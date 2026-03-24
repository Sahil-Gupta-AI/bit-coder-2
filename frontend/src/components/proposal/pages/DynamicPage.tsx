import type { ProposalPage } from "@/types/proposal";

interface Props {
  page: ProposalPage;
  theme: any;
}

export const DynamicPage = ({ page, theme }: Props) => {
  const { title, content, design } = page;
  
  const description = content?.description || "";
  const points = content?.points || [];

  return (
    <div className="proposal-page slide-card w-[1024px] h-[576px] bg-gray-50 relative p-16 shadow-sm overflow-hidden border border-border flex flex-col">
      <div 
        className="absolute top-0 left-0 w-full h-2" 
        style={{ backgroundColor: theme.colorHex }} 
      />
      
      <h2 className="text-4xl font-extrabold mb-8 uppercase tracking-wide" style={{ color: theme.colorHex }}>
        {title}
      </h2>

      <div className="flex-1 overflow-hidden flex flex-col justify-center">
        {design === "minimal" && (
          <div className="space-y-6 max-w-4xl">
            {description && <p className="text-xl leading-relaxed text-foreground/80 font-light">{description}</p>}
            {points.length > 0 && (
              <ul className="space-y-4 mt-6">
                {points.map((p: string | any, i: number) => (
                  <li key={i} className="flex gap-4 items-start">
                    <div className="w-2 h-2 rounded-full mt-3 flex-shrink-0" style={{ backgroundColor: theme.colorHex }} />
                    <span className="text-lg leading-relaxed">{typeof p === 'string' ? p : (p.text || p.title || JSON.stringify(p))}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {design === "grid" && (
          <div className="grid grid-cols-2 gap-8 w-full max-h-full overflow-hidden">
            {description && (
              <div className="col-span-2 text-xl leading-relaxed text-foreground/80 font-light mb-4">
                {description}
              </div>
            )}
            {points.map((p: any, i: number) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-border">
                {p.title && <h4 className="text-lg font-bold mb-3" style={{ color: theme.colorHex }}>{p.title}</h4>}
                <p className="text-md text-muted-foreground leading-relaxed">{p.text || p}</p>
              </div>
            ))}
          </div>
        )}

        {design === "pointers" && (
          <div className="flex gap-12 items-center w-full h-full">
            <div className="w-1/3">
              <h3 className="text-2xl font-bold mb-4">{description || "Key Takeaways"}</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                A structured breakdown of the core concepts driving this proposal.
              </p>
            </div>
            <div className="w-2/3 grid grid-cols-1 gap-4 max-h-full overflow-hidden">
              {points.map((p: any, i: number) => (
                <div key={i} className="flex items-center gap-6 bg-white p-6 rounded-2xl shadow-sm border border-border">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0" style={{ backgroundColor: theme.colorHex }}>
                    {i + 1}
                  </div>
                  <div>
                    {p.title && <h4 className="text-lg font-bold text-foreground">{p.title}</h4>}
                    <p className="text-md text-muted-foreground">{p.text || p}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
