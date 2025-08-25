import PptxGenJS from "pptxgenjs";

export const runtime = "nodejs";

export async function GET(){
  const pptx = new PptxGenJS();
  const slide = pptx.addSlide();
  slide.addText("QBR Deck (Sample)", { x:0.5, y:0.5, fontSize:24, bold:true });
  slide.addText("Wins, ROI, Adoption, Risks, Roadmap, Renewal", { x:0.5, y:1.2, fontSize:14 });
  const s2 = pptx.addSlide();
  s2.addText("Paste your generated content here.", { x:0.5, y:0.5, fontSize:18 });
  const arrayBuffer = await pptx.write("arraybuffer");
  return new Response(Buffer.from(arrayBuffer), {
    headers: {
      "Content-Type":"application/vnd.openxmlformats-officedocument.presentationml.presentation",
      "Content-Disposition":"attachment; filename=QBR-Sample.pptx"
    }
  });
}
