import s from "./home3.module.css";

export default function WingSculpture() {
  return (
    <svg className={s.wingSvg} viewBox="0 0 620 600" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="h3-wing" x1="90" y1="90" x2="490" y2="480" gradientUnits="userSpaceOnUse">
          <stop stopColor="#efffb4" /><stop offset=".22" stopColor="#d1f474" /><stop offset=".43" stopColor="#729b3d" /><stop offset=".51" stopColor="#ecffa8" /><stop offset=".61" stopColor="#91bc4e" /><stop offset=".83" stopColor="#30552c" /><stop offset="1" stopColor="#122c1c" />
        </linearGradient>
        <linearGradient id="h3-edge" x1="130" y1="120" x2="420" y2="500" gradientUnits="userSpaceOnUse"><stop stopColor="#fcffe9" /><stop offset=".5" stopColor="#b4d974" /><stop offset="1" stopColor="#365233" /></linearGradient>
        <linearGradient id="h3-fold" x1="220" y1="210" x2="440" y2="470" gradientUnits="userSpaceOnUse"><stop stopColor="#163923" /><stop offset=".35" stopColor="#56803b" /><stop offset=".65" stopColor="#d9f29c" /><stop offset="1" stopColor="#8ebc56" /></linearGradient>
        <filter id="h3-shadow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18" /></filter>
      </defs>
      <ellipse cx="329" cy="510" rx="145" ry="20" fill="#28482e" opacity=".2" filter="url(#h3-shadow)" />
      <g className={s.wingFeathers}>
        <path d="M144 106C258 110 461 135 481 215C499 285 398 371 318 463C339 360 356 288 321 238C288 193 190 158 144 106Z" fill="url(#h3-wing)" stroke="url(#h3-edge)" strokeWidth="2" />
        <path d="M111 181C237 184 413 210 421 280C428 344 350 405 292 468C309 379 318 329 286 291C256 256 151 222 111 181Z" fill="url(#h3-wing)" stroke="url(#h3-edge)" strokeWidth="2" />
        <path d="M101 259C202 258 353 285 357 338C362 380 307 428 266 473C277 408 271 378 245 356C213 329 139 298 101 259Z" fill="url(#h3-wing)" stroke="url(#h3-edge)" strokeWidth="2" />
        <path d="M124 337C203 340 286 355 293 394C298 424 267 456 244 478C245 431 194 404 161 380C144 367 132 351 124 337Z" fill="url(#h3-wing)" stroke="url(#h3-edge)" strokeWidth="2" />
        <path d="M318 463C398 371 499 285 481 215C466 291 348 296 318 463Z" fill="url(#h3-fold)" />
        <path d="M292 468C350 405 428 344 421 280C407 336 311 352 292 468Z" fill="url(#h3-fold)" />
        <path d="M266 473C307 428 362 380 357 338C344 377 281 402 266 473Z" fill="url(#h3-fold)" />
        <path d="M244 478C267 456 298 424 293 394C278 425 252 441 244 478Z" fill="url(#h3-fold)" />
        <path d="M147 108C273 124 433 148 470 211M114 183C243 203 378 223 409 278M105 262C207 279 326 298 347 337" stroke="#f5ffd9" strokeOpacity=".65" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
