// app/equipe/page.tsx
import client from "@/tina/__generated__/client";
import { Block } from "@/components/blocks";
import Layout from "@/components/layout/layout";

export default async function EquipePage() {
  const { data } = await client.queries.page({ 
    relativePath: "home.mdx"
  });

  const teamBlock = data.page.blocks?.find(
    block => block?.__typename === "PageBlocksTeam"
  );

  if (!teamBlock) return <div>Contenu non trouvé</div>;

  return (
    <Layout>
      <Block {...teamBlock} />
    </Layout>
  );
}

export const metadata = {
  title: "Notre Équipe - MGC Group Africa",
  description: "Découvrez l'équipe dirigeante et l'organigramme de MGC Group Africa",
};