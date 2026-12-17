import { TransitionLink } from "@/components/motion/TransitionLink";

export default function NotFound() {
  return (
    <div className="wrap grid min-h-svh place-content-center text-center">
      <h1 className="display text-[clamp(2.4rem,9vw,8rem)]">Out of frame.</h1>
      <p className="lede mx-auto mt-6">This page doesn&apos;t exist. The photographs are in the portfolio.</p>
      <p className="mt-8"><TransitionLink href="/portfolio" className="btn">Explore portfolio</TransitionLink></p>
    </div>
  );
}
