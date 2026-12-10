// Illustrative mock of the V-SHADOW guidance screen: the camera view with the
// next part marked, the current step, and a short voice exchange.
// It is a concept drawing, not a product screenshot, and is labelled as such.
export default function VShadowConcept() {
  return (
    <div className="rounded-2xl border border-white/10 bg-navy-900 overflow-hidden">
      <div className="h-8 bg-navy-800 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-electric animate-pulse" />
          <span className="text-xs text-gray-500">Guidance screen</span>
        </div>
        <span className="text-xs text-gray-600">Concept view</span>
      </div>

      <div className="p-6 space-y-4">
        {/* Camera view with the next part marked */}
        <div className="rounded-lg bg-navy-800 overflow-hidden">
          <svg
            viewBox="0 0 400 220"
            className="w-full h-auto"
            role="img"
            aria-label="Camera view of a vehicle mechanism with the next connector to unplug marked"
          >
            {/* Mechanism outline */}
            <g fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <rect x="24" y="158" width="352" height="40" rx="6" />
              <path d="M70 158L146 84H250" strokeWidth={8} />
              <rect x="176" y="112" width="96" height="16" rx="8" />
              <path d="M272 120H300" />
              <circle cx="48" cy="178" r="6" />
              <circle cx="352" cy="178" r="6" />
            </g>
            <g fill="#0F1629" stroke="rgba(255,255,255,0.28)" strokeWidth={2}>
              <circle cx="70" cy="158" r="7" />
              <circle cx="146" cy="84" r="7" />
              <circle cx="250" cy="84" r="7" />
            </g>

            {/* Wiring harness leading to the connector */}
            <path
              d="M24 52C80 40 110 118 190 140S296 150 314 132"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth={2}
              strokeDasharray="5 5"
              strokeLinecap="round"
            />
            <rect x="308" y="114" width="40" height="24" rx="4" fill="#161D35" stroke="rgba(255,255,255,0.35)" strokeWidth={2} />
            <path d="M318 122V130M328 122V130M338 122V130" stroke="rgba(255,255,255,0.35)" strokeWidth={2} strokeLinecap="round" />

            {/* The marked part */}
            <rect x="296" y="102" width="64" height="48" rx="8" fill="rgba(0,163,255,0.10)" stroke="#00A3FF" strokeWidth={2} />
            <path d="M328 102V64" stroke="#00A3FF" strokeWidth={2} strokeLinecap="round" />
            <rect x="214" y="34" width="172" height="30" rx="8" fill="#00A3FF" />
            <text x="300" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">
              Unplug this connector
            </text>
          </svg>
        </div>

        {/* Current step */}
        <div className="rounded-lg bg-navy-800 p-4">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
            <span>Step 4 of 9</span>
            <span>3 parts logged</span>
          </div>
          <div className="h-1 rounded bg-white/5">
            <div className="h-full w-[44%] rounded bg-electric" />
          </div>
        </div>

        {/* Voice exchange */}
        <div className="space-y-3">
          <div className="flex justify-end">
            <div className="bg-electric/10 rounded-xl rounded-tr-none px-4 py-2.5 max-w-[80%]">
              <p className="text-sm text-gray-300">This one?</p>
            </div>
          </div>
          <div className="flex justify-start">
            <div className="bg-navy-800 rounded-xl rounded-tl-none px-4 py-2.5 max-w-[80%]">
              <p className="text-sm text-gray-400">
                <span className="text-electric font-medium whitespace-nowrap">V-SHADOW</span> Yes. Press the tab and pull it
                straight out.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
