import { type FC, Suspense } from "react";
import Features from "@/components/home/Features";
import Hero from "@/components/home/Hero";
import ProductList from "@/components/home/ProductList";
import Loading from "./loading";

interface Props {
  searchParams: Promise<{ query?: string }>;
}

const Home: FC<Props> = async ({ searchParams }) => {
  const { query } = await searchParams;

  return (
    <div className="page">
      <Hero />

      <Features />

      <div id="products" className="mt-20">
        <Suspense fallback={<Loading />}>
          <ProductList query={query?.slice(0, 100)} />
        </Suspense>
      </div>
    </div>
  );
};

export default Home;
