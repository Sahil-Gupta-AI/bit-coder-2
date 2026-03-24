import { Button } from "@/components/ui/button";
import { Download, Loader2, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import type { ProposalData } from "@/types/proposal";
import { proposalThemes } from "@/types/proposal";
import { useToast } from "@/hooks/use-toast";

import { CoverPage } from "./pages/CoverPage";
import { PersonalInfoPage } from "./pages/PersonalInfoPage";
import { DynamicPage } from "./pages/DynamicPage";

interface Props {
  data: ProposalData;
}

const ProposalPreviewStep = ({ data }: Props) => {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const { toast } = useToast();

  const themeConfig = proposalThemes.find(t => t.id === data.themeId) || proposalThemes[0];

  const handleDownload = async () => {
    setLoading(true);
    try {
      const pageNodes = document.querySelectorAll(".proposal-page");
      if (!pageNodes || pageNodes.length === 0) {
        throw new Error("No pages found to export. Please ensure the AI has generated the deck.");
      }

      // True Presentation Dimensions
      const pdf = new jsPDF("l", "pt", [1024, 576]);
      
      for (let i = 0; i < pageNodes.length; i++) {
        const pageEl = pageNodes[i] as HTMLElement;
        const canvas = await html2canvas(pageEl, { scale: 1.5, useCORS: true });
        const imgData = canvas.toDataURL("image/jpeg", 0.7);
        
        if (i > 0) pdf.addPage([1024, 576], "l");
        pdf.addImage(imgData, "JPEG", 0, 0, 1024, 576);
      }

      // Download IMMEDIATELY!
      pdf.save(`Proposal_Deck_${data.clientName?.replace(/\s+/g, "_") || "Client"}.pdf`);
      setDone(true);
      toast({ title: "PDF Downloaded", description: "Saved directly to your device. Cloud sync starting..." });

      // Build blob for upload
      const pdfBlob = pdf.output("blob");
      const formData = new FormData();
      formData.append("file", pdfBlob, "proposal.pdf");

      const uploadRes = await fetch("http://localhost:5000/api/upload/proposal-pdf", {
        method: "POST",
        body: formData,
      });

      const uploadData = await uploadRes.json();
      if (!uploadRes.ok) throw new Error(uploadData.message || "Failed to upload Proposal PDF");

      // Save Proposal to MongoDB
      const token = localStorage.getItem("token");
      const saveRes = await fetch("http://localhost:5000/api/proposals/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          ...data,
          pdfUrl: uploadData.url
        })
      });

      if (!saveRes.ok) {
        const err = await saveRes.json().catch(() => ({}));
        throw new Error(err.message || "Failed to save proposal to cloud");
      }

      toast({ title: "Cloud Sync Successful", description: "Presentation securely backed up to the database." });
    } catch (err: any) {
      console.error("DEBUG SYNC ERROR:", err);
      toast({ 
        title: "Cloud Sync Error", 
        description: err.message || JSON.stringify(err), 
        variant: "destructive" 
      });
    } finally {
      setLoading(false);
    }
  };

  const renderPage = (page: any, index: number) => {
    switch (page.type) {
      case "cover":
        return <CoverPage key={index} page={page} theme={themeConfig} />;
      case "personal_info":
        return <PersonalInfoPage key={index} page={page} theme={themeConfig} />;
      default:
        return <DynamicPage key={index} page={page} theme={themeConfig} />;
    }
  };

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Preview Presentation Deck</h2>
        <Button
          onClick={handleDownload}
          disabled={loading || !data.pages || data.pages.length === 0}
          className="gradient-primary text-primary-foreground shadow-primary hover:opacity-90 gap-2"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : done ? <CheckCircle2 className="h-4 w-4" /> : <Download className="h-4 w-4" />}
          {loading ? "Exporting Slides..." : done ? "Download Again" : "Download Pitch Deck"}
        </Button>
      </div>

      <div id="proposal-preview" className="space-y-12 flex flex-col items-center pb-24">
        {(!data.pages || data.pages.length === 0) ? (
          <div className="w-[1024px] h-[576px] bg-muted/30 flex items-center justify-center rounded-xl border-dashed border-2">
            <p className="text-muted-foreground font-medium text-lg">No slides generated yet. Please return to the AI step.</p>
          </div>
        ) : (
          data.pages.map((page, index) => renderPage(page, index))
        )}
      </div>
    </div>
  );
};

export default ProposalPreviewStep;
