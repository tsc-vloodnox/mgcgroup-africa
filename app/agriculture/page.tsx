// app/agriculture/page.tsx
import client from "@/tina/__generated__/client";
import { Block } from "@/components/blocks";
import Layout from "@/components/layout/layout";

export default async function AgriculturePage() {
  const { data } = await client.queries.page({ 
    relativePath: "home.mdx"
  });

  // Afficher seulement le block Agriculture
  const agroBlock = data.page.blocks?.find(
    block => block?.__typename === "PageBlocksAgro"
  );

  if (!agroBlock) return <div>Contenu non trouvé</div>;

  return (
    <Layout>
      <Block {...agroBlock} />
    </Layout>
  );
}

export const metadata = {
  title: "Nos Produits Agricoles Bio - MGC Group Africa",
  description: "Découvrez nos produits agricoles biologiques : maïs, riz, tomate, pastèque et oignon cultivés à Forécariah",
};