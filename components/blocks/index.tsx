import { tinaField } from "tinacms/dist/react";
import { Page, PageBlocks } from "../../tina/__generated__/types";
import { Hero } from "./hero";
import { About } from "./about";
import { Agro } from "./agro";
import { Vtc } from "./vtc";
import { Team } from "./team";
import { Cta } from "./cta";

export const Block = (block: PageBlocks) => {
  switch (block.__typename) {
    case "PageBlocksHero":
      return <Hero data={block} />;
    case "PageBlocksAbout":
      return <About data={block} />;
    case "PageBlocksAgro":
      return <Agro data={block} />;
    case "PageBlocksVtc":
      return <Vtc data={block} />;
    case "PageBlocksTeam":
      return <Team data={block} />;
    case "PageBlocksCta":
      return <Cta data={block} />;
    default:
      return null;
  }
};

// Composant Blocks pour afficher plusieurs blocks (homepage)
export const Blocks = ({ blocks }: { blocks?: PageBlocks[] }) => {
  if (!blocks) return null;
  return (
    <>
      {blocks.map(function (block, i) {
        return (
          <div key={i} data-tina-field={tinaField(block)}>
            <Block {...block} />
          </div>
        );
      })}
    </>
  );
};