import type { Metadata } from "next";
import Link from "next/link";
import VShadowConcept from "@/components/VShadowConcept";

export const metadata: Metadata = {
  title: "V-SHADOW: AI Repair Guide",
  description:
    "V-SHADOW is an AI guide for hands-on vehicle repair, now in development. A depth camera, a screen overlay and voice guidance walk a technician through an unfamiliar vehicle one step at a time.",
  openGraph: {
    title: "V-SHADOW: AI Repair Guide",
    description:
      "An AI guide for hands-on vehicle repair, now in development. It sees the work, marks the next step and talks the technician through it.",
  },
};

export default function VShadowPage() {
  const capabilities = [
    {
      title: "Sees the Work",
      description:
        "A depth camera watches the work area and tracks each part in 3D, so the guidance stays locked to the real vehicle in front of the technician.",
    },
    {
      title: "Marks the Next Step",
      description:
        "A screen shows the live camera view and marks the exact connector to unplug or bolt to remove. No hunting through a manual for the right diagram.",
    },
    {
      title: "Talks It Through",
      description:
        "Ask a question by voice or point at the screen. The answer comes out loud, one step at a time, while both hands stay on the job.",
    },
    {
      title: "Reads the Vehicle",
      description:
        "V-SHADOW reads the vehicle's diagnostic data to see what the vehicle reports. It never writes to the vehicle.",
    },
    {
      title: "Remembers Every Part",
      description:
        "Every part that comes off is logged with its step. Reassembly follows the same path in reverse, with nothing left on the bench.",
    },
    {
      title: "Runs on Site",
      description:
        "V-SHADOW is developed for NVIDIA DGX Spark, so the models run on site and keep working where the connection is poor. A larger cloud model checks the hard questions.",
    },
  ];

  type StackStatus = "Development target" | "Used in SARATHI" | "Planned";

  const stackStatusStyle: Record<StackStatus, string> = {
    "Development target": "bg-electric/10 text-electric border-electric/20",
    "Used in SARATHI": "bg-cyan/10 text-cyan border-cyan/20",
    Planned: "bg-white/5 text-gray-400 border-white/10",
  };

  const stack: { name: string; role: string; status: StackStatus }[] = [
    {
      name: "NVIDIA DGX Spark",
      role: "The local models, the orchestration and the safety gates are built to run on it, next to the vehicle.",
      status: "Development target",
    },
    {
      name: "NVIDIA Jetson Orin Nano",
      role: "Ran SARATHI, the offline voice assistant that V-SHADOW grew out of.",
      status: "Used in SARATHI",
    },
    {
      name: "FoundationPose",
      role: "Tracks the position and orientation of each part in 3D from depth video, so the marks stay on the right part.",
      status: "Planned",
    },
    {
      name: "NVIDIA Isaac ROS",
      role: "Camera and perception pipelines that feed the guidance.",
      status: "Planned",
    },
    {
      name: "NVIDIA TensorRT",
      role: "Optimized inference, so the local models answer fast enough for hands-on work.",
      status: "Planned",
    },
    {
      name: "Jetson AGX Thor class module",
      role: "A compact module for a unit that travels to the vehicle.",
      status: "Planned",
    },
  ];

  const testVehicle = [
    {
      src: "/images/v-shadow/z4-roof-up.jpg",
      alt: "The 2009 BMW Z4 test vehicle with its hardtop closed",
      label: "Hardtop closed",
    },
    {
      src: "/images/v-shadow/z4-roof-down.jpg",
      alt: "The same Z4 with its hardtop folded into the trunk",
      label: "Hardtop folded into the trunk",
    },
  ];

  const guardrails = [
    "Reads vehicle data and never writes to it",
    "Rules and safety gates around every session",
    "Every step and every disagreement logged for review",
  ];

  const audiences = [
    {
      title: "Technicians on Unfamiliar Vehicles",
      description:
        "A combustion-engine technician repairing an EV for the first time gets step-by-step guidance on a platform they have never opened.",
    },
    {
      title: "Fleets Without Factory Support",
      description:
        "Operators of EVs whose manufacturers have closed have no dealer network to call. Guided repair brings the procedure to the vehicle.",
    },
    {
      title: "Training",
      description:
        "New technicians learn a procedure on the real vehicle, with a guide at their shoulder and a record of every step they took.",
    },
  ];

  const stages = [
    {
      step: "Now",
      title: "First Field Test",
      description:
        "A retractable hardtop repair on a 2009 BMW Z4. A real repair, run like a validation program, to measure where the guidance holds and where it needs work.",
    },
    {
      step: "Next",
      title: "Unfamiliar Vehicles",
      description: (
        <>
          Guided repairs for technicians working on vehicles they do not know,
          starting with EVs. Vehicle data from{" "}
          <span className="whitespace-nowrap">V-DRIVE</span> feeds the guidance.
        </>
      ),
    },
    {
      step: "Later",
      title: "Beyond the Garage",
      description:
        "Technician training and other hands-on technical work where experienced hands are scarce.",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="pt-16 pb-24 px-6 gradient-mesh">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center pt-12">
            <div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-300 transition-colors mb-6"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                Products
              </Link>
              <div className="mb-4">
                <span className="text-xs font-medium px-3 py-1 rounded-full border bg-electric/10 text-electric border-electric/20">
                  In development
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-2">
                V-SHADOW
              </h1>
              <p className="text-electric text-lg font-medium mb-6">
                AI Repair Guide
              </p>
              <p className="text-lg text-gray-400 mb-8">
                An expert at the technician&apos;s shoulder. A depth camera watches the
                work area, a screen marks the exact connector to unplug or bolt to
                remove, and a voice talks the technician through the job one step at
                a time.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-electric hover:bg-electric-dark text-white font-medium px-6 py-3 rounded-lg transition-colors"
                >
                  Talk to Us
                </Link>
                <Link
                  href="/roadmap"
                  className="inline-flex items-center justify-center border border-white/10 hover:border-white/20 text-white font-medium px-6 py-3 rounded-lg transition-colors"
                >
                  See the Roadmap
                </Link>
              </div>
            </div>

            <VShadowConcept />
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12">
            What <span className="whitespace-nowrap">V-SHADOW</span> does
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => (
              <div
                key={cap.title}
                className="rounded-xl border border-white/5 bg-surface p-6"
              >
                <h3 className="text-white font-semibold mb-3">{cap.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NVIDIA stack */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-12 items-start">
          <div>
            <h2 className="text-3xl font-bold text-white mb-4">Built on NVIDIA</h2>
            <p className="text-gray-400">
              The models run on NVIDIA hardware next to the vehicle. DGX Spark is the
              development target today, and the rest of the stack is planned.
            </p>
            <figure className="mt-8">
              <div className="relative w-fit mx-auto">
                <img
                  src="/images/v-shadow/v-shadow-wearable-concept.jpg"
                  alt="Concept render of a wearable unit: a depth camera on a head strap, display glasses, and a computer and battery on a belt"
                  width={720}
                  height={1505}
                  className="h-[480px] lg:h-[560px] w-auto rounded-2xl border border-white/10"
                />
                <span className="absolute top-3 left-3 text-xs font-medium px-2.5 py-0.5 rounded-full border bg-navy-900/80 text-gray-300 border-white/10">
                  Concept render
                </span>
              </div>
              <figcaption className="mt-3 text-sm text-gray-500 text-center">
                A wearable unit for work at the vehicle: a depth camera on the head, a
                display in the glasses and compute on the belt.
              </figcaption>
            </figure>
          </div>
          <div className="lg:col-span-2">
            <div className="grid sm:grid-cols-2 gap-6">
              {stack.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-white/5 bg-surface p-6"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="text-white font-semibold">{item.name}</h3>
                    <span
                      className={`text-xs font-medium px-2.5 py-0.5 rounded-full border shrink-0 ${stackStatusStyle[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.role}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-600 mt-8">
              NVIDIA and the NVIDIA product names on this page are trademarks of NVIDIA
              Corporation.
            </p>
          </div>
        </div>
      </section>

      {/* Human in control */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">
                The AI advises.
                <br />
                <span className="text-electric">The technician decides.</span>
              </h2>
              <p className="text-gray-400">
                V-SHADOW guides and the person stays in control. Every decision and
                every physical action remains with the technician. When the two
                disagree, that moment is recorded and used to make the next version
                better.
              </p>
            </div>
            <div className="space-y-4">
              {guardrails.map((rule) => (
                <div
                  key={rule}
                  className="flex items-center gap-3 rounded-lg border border-white/5 bg-surface px-4 py-3"
                >
                  <svg className="w-4 h-4 text-electric shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-gray-400">{rule}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-balance">
            Built for the vehicle you have never worked on
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {audiences.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/5 bg-surface p-6"
              >
                <h3 className="text-white font-semibold mb-3">{item.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where it stands */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">
            Where it stands
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-center mb-12">
            V-SHADOW is in development and is not yet available. It grows out of
            SARATHI, our voice assistant that ran fully offline on an NVIDIA Jetson
            Orin Nano.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {stages.map((item) => (
              <div key={item.step} className="text-center">
                <div className="h-16 px-5 rounded-2xl bg-electric/10 text-electric mx-auto mb-4 inline-flex items-center justify-center text-lg font-bold">
                  {item.step}
                </div>
                <h3 className="text-white font-semibold mb-3">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>

          {/* The first test vehicle */}
          <div className="mt-16">
            <div className="grid sm:grid-cols-2 gap-6">
              {testVehicle.map((shot) => (
                <figure key={shot.src}>
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    width={1400}
                    height={1050}
                    className="w-full h-auto rounded-2xl border border-white/10"
                  />
                  <figcaption className="mt-3 text-sm text-gray-500">{shot.label}</figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-8 text-gray-400 max-w-2xl mx-auto text-center">
              The first test vehicle is a 2009 BMW Z4. Its retractable hardtop folds
              into the trunk, and that mechanism is the first repair V-SHADOW guides.
            </p>
            <p className="mt-3 text-xs text-gray-600 text-center">
              BMW and Z4 are trademarks of BMW AG. Veynqor is not affiliated with BMW.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Help shape <span className="whitespace-nowrap">V-SHADOW</span>
          </h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto">
            We are looking for technicians, repair shops and fleet operators who
            want to test guided repair with us.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-electric hover:bg-electric-dark text-white font-medium px-8 py-3.5 rounded-lg transition-colors text-lg"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
