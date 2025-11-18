// app/contact/page.tsx
import client from "@/tina/__generated__/client";
import { Block } from "@/components/blocks";
import Layout from "@/components/layout/layout";

export default async function ContactPage() {
  const { data } = await client.queries.page({ 
    relativePath: "home.mdx"
  });

  const ctaBlock = data.page.blocks?.find(
    block => block?.__typename === "PageBlocksCta"
  );

  if (!ctaBlock) return <div>Contenu non trouvé</div>;

  return (
    <Layout>
      <Block {...ctaBlock} />
    </Layout>
  );
}

export const metadata = {
  title: "Contact - MGC Group Africa",
  description: "Une question sur nos produits agricoles ou NAbHÖRAN ? Contactez-nous",
};