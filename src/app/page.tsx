import { Hero } from "@/components/Hero";
import { Threads } from "@/components/Threads";
import { Collection } from "@/components/Collection";
import { Proverb } from "@/components/Proverb";
import { Details } from "@/components/Details";
import { Exhibitions } from "@/components/Exhibitions";
import { Studio } from "@/components/Studio";
import { Collect } from "@/components/Collect";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Threads />
      <Collection />
      <Proverb />
      <Details />
      <Exhibitions />
      <Studio />
      <Collect />
    </main>
  );
}
