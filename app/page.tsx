import React from "react";
import client from "@/tina/__generated__/client";
import Layout from "@/components/layout/layout";
import { Blocks } from "@/components/blocks";
export const revalidate = 300;

export default async function Home() {
  const { data } = await client.queries.page({ 
    relativePath: "home.mdx" // ou .json
  });

  // Filtrer pour afficher seulement Hero et About
  const homeBlocks = data.page.blocks?.filter(block => 
    block?.__typename === "PageBlocksHero" || 
    block?.__typename === "PageBlocksAbout" ||
    block?.__typename === "PageBlocksCta"
  );

  return (
    <Layout>
      <Blocks blocks={homeBlocks} />
    </Layout>
  );
}

export const metadata = {
  title: "MGC Group Africa - Agro-business & Transport Moderne",
  description: "De l'agriculture durable au transport moderne en Guinée",
};