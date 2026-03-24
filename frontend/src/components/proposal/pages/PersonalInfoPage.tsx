import type { ProposalPage } from "@/types/proposal";

interface Props {
  page: ProposalPage;
  theme: any;
}

export const PersonalInfoPage = ({ page, theme }: Props) => {
  const content = page.content || {};
  const { name, degree, university, graduation, bio } = content;

  return (
    <div className="proposal-page slide-card w-[1024px] h-[576px] bg-white relative flex shadow-sm overflow-hidden border border-border">
      {/* Left Sidebar */}
      <div className="w-1/3 h-full p-12 text-white flex flex-col justify-between relative" style={{ backgroundColor: theme.colorHex }}>
        <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
        <div className="relative z-10">
          <h2 className="text-4xl font-bold mb-4">{name || "Candidate Name"}</h2>
          <div className="w-12 h-1 bg-white mb-8"></div>
          
          <div className="space-y-6">
            <div>
              <p className="text-white/70 text-sm uppercase tracking-wider font-semibold mb-1">Degree</p>
              <p className="text-xl font-medium">{degree}</p>
            </div>
            <div>
              <p className="text-white/70 text-sm uppercase tracking-wider font-semibold mb-1">University</p>
              <p className="text-xl font-medium">{university}</p>
            </div>
            <div>
              <p className="text-white/70 text-sm uppercase tracking-wider font-semibold mb-1">Graduation</p>
              <p className="text-xl font-medium">{graduation}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Content */}
      <div className="w-2/3 h-full p-16 flex flex-col justify-center">
        <h3 className="text-3xl font-extrabold mb-6" style={{ color: theme.colorHex }}>
          {page.title || "Personal Background"}
        </h3>
        <p className="text-xl leading-relaxed text-foreground/80 font-light">
          {bio || "Details regarding the candidate's academic and professional background."}
        </p>
      </div>
    </div>
  );
};
