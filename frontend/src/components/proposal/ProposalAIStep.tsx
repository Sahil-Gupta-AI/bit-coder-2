import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, Loader2, RefreshCw, Check, Pencil } from "lucide-react";
import type { ProposalData, ProposalSections } from "@/types/proposal";
import { useToast } from "@/hooks/use-toast";

interface Props {
  data: ProposalData;
  onChange: (updates: Partial<ProposalData>) => void;
}

const ProposalAIStep = ({ data, onChange }: Props) => {
  const [loading, setLoading] = useState(false);
  const [regeneratingKey, setRegeneratingKey] = useState<string | null>(null);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const { toast } = useToast();

  const sectionsList = data.templateSections?.length ? data.templateSections : Object.keys(data.sections || {});

  const formatLabel = (key: string) => {
    const result = key.replace(/([A-Z])/g, " $1");
    return result.charAt(0).toUpperCase() + result.slice(1);
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/ai/generate-proposal", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
        body: JSON.stringify(data)
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Generation failed.");
      }
      const responseBody = await res.json();
      onChange({ pages: responseBody.pages });
      toast({ title: "AI Generation Successful!" });
    } catch (err: any) {
      toast({ title: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h2 className="mb-2 text-2xl font-bold text-foreground">AI Deck Generation</h2>
        <p className="text-muted-foreground">Configure tone and style, then let AI instantly build your structured presentation slides.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Tone</Label>
          <Select value={data.tone} onValueChange={(v) => onChange({ tone: v as ProposalData["tone"] })}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Formal">Formal</SelectItem>
              <SelectItem value="Professional">Professional</SelectItem>
              <SelectItem value="Persuasive">Persuasive</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Proposal Style</Label>
          <Select value={data.proposalStyle} onValueChange={(v) => onChange({ proposalStyle: v as ProposalData["proposalStyle"] })}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Short">Short</SelectItem>
              <SelectItem value="Detailed">Detailed</SelectItem>
              <SelectItem value="Executive">Executive</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button onClick={handleGenerate} disabled={loading} className="gradient-primary text-primary-foreground shadow-primary hover:opacity-90 gap-2 w-full">
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
        {loading ? "Generating intelligent presentation pages..." : data.pages ? "Regenerate Entire Deck" : "Generate Pitch Deck"}
      </Button>

      {data.pages && (
        <div className="space-y-4">
          <h3 className="font-bold text-lg mt-8 mb-4 border-b pb-2">Generated Slides ({data.pages.length})</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.pages.map((page, index) => (
              <div key={index} className="rounded-xl border bg-card p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <div className="bg-primary/10 text-primary font-bold px-2 py-0.5 rounded text-xs">
                    Slide {index + 1}
                  </div>
                  <div className="bg-muted text-muted-foreground font-medium px-2 py-0.5 rounded text-xs uppercase tracking-wider">
                    {page.type} - {page.design}
                  </div>
                </div>
                <h4 className="font-bold text-foreground text-lg mb-2">{page.title}</h4>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {page.content?.description || page.content?.bio || page.content?.organization || "Structured visual components generated."}
                </p>
                {page.content?.points && Array.isArray(page.content.points) && (
                  <div className="mt-3 text-xs bg-muted/50 p-2 rounded">
                    Includes {page.content.points.length} key points/pointers
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProposalAIStep;
