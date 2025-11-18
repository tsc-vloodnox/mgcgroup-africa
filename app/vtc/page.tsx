// app/vtc/page.tsx
import client from "@/tina/__generated__/client";
import { Block } from "@/components/blocks";
import Layout from "@/components/layout/layout";

export default async function VtcPage() {
  const { data } = await client.queries.page({ 
    relativePath: "home.mdx"
  });

  const vtcBlock = data.page.blocks?.find(
    block => block?.__typename === "PageBlocksVtc"
  );

  if (!vtcBlock) return <div>Contenu non trouvé</div>;

  return (
    <Layout>
      <Block {...vtcBlock} />
    </Layout>
  );
}

export const metadata = {
  title: "NAbHÖRAN - Application VTC en Guinée - MGC Group Africa",
  description: "Téléchargez NAbHÖRAN, l'application de transport VTC qui révolutionne la mobilité en Guinée",
};