import type { ProposalPage } from "@/types/proposal";
import { cn } from "@/lib/utils";

interface Props {
  page: ProposalPage;
  theme: any;
}

export const CoverPage = ({ page, theme }: Props) => {
  const content = page.content || {};
  const { title, subtitle, organization, mentors, author } = content;

  return (
    <div className="proposal-page slide-card w-[1024px] h-[576px] bg-white relative flex flex-col justify-center items-center shadow-sm overflow-hidden border border-border">
      {/* Decorative Orbs */}
      <div 
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none" 
        style={{ backgroundColor: theme.colorHex }} 
      />
      <div 
        className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none" 
        style={{ backgroundColor: theme.colorHex }} 
      />

      <div className="z-10 text-center max-w-3xl space-y-6">
        <h3 className="text-xl font-medium tracking-widest uppercase text-muted-foreground">{organization || "Proposal"}</h3>
        <div className="space-y-2">
          <h1 
            className="text-6xl font-extrabold tracking-tight"
            style={{ color: theme.colorHex }}
          >
            {title || page.title}
          </h1>
          {subtitle && <p className="text-2xl text-foreground font-light">{subtitle}</p>}
        </div>

        <div className="pt-12 grid grid-cols-2 gap-8 text-left mt-12 bg-gray-50/50 p-8 rounded-2xl border border-gray-100 backdrop-blur-sm">
          {mentors && (
            <div>
              <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-1">Mentors</p>
              <p className="text-lg font-medium">{mentors}</p>
            </div>
          )}
          {author && (
            <div>
              <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-1">Prepared By</p>
              <p className="text-lg font-medium">{author}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
