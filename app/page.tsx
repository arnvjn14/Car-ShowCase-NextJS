import React from "react";
import { Hero } from "@/components";

type Props = {};

function Home({}: Props) {
  return (
    <main className="overflow-hidden">
      <Hero />
    </main>
  );
}

export default Home;
