// Decorative paper layers with torn, uneven edges. They sit behind the page
// content, so only the paper's outline is roughened and the text stays crisp.
//
// How the torn edge works: feTurbulence generates random noise, and
// feDisplacementMap pushes the edge pixels of each layer around by that noise.
// Each layer uses a different seed so the two edges never line up.
export default function TornPaper() {
  return (
    <>
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <filter id="torn-edge" x="-3%" y="-3%" width="106%" height="106%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" seed="7" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="torn-edge-under" x="-3%" y="-3%" width="106%" height="106%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="4" seed="23" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="11" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {/* the page underneath, peeking out at the right and bottom */}
      <div aria-hidden="true" className="paper-layer paper-layer--under" />
      {/* the page itself */}
      <div aria-hidden="true" className="paper-layer" />
    </>
  )
}
