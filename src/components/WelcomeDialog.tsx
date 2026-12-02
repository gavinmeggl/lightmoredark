"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// A one-time, dismissible "system message" on the homepage.
export default function WelcomeDialog() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      if (!sessionStorage.getItem("lmd-hello")) setShow(true);
    } catch {
      setShow(true);
    }
  }, []);
  const close = () => {
    setShow(false);
    try {
      sessionStorage.setItem("lmd-hello", "1");
    } catch {}
  };
  if (!show) return null;
  return (
    <div className="dialog-wrap" role="alertdialog" aria-modal="true" aria-labelledby="dlg-title">
      <div className="win dialog">
        <div className="titlebar">
          <span className="titlebar-text" id="dlg-title">
            LMD.exe
          </span>
          <span className="titlebar-btns">
            <button className="tb-btn" onClick={close} aria-label="Close">
              ✕
            </button>
          </span>
        </div>
        <div className="dialog-body">
          <Image src="/brand/plant.png" alt="" width={56} height={50} />
          <p>
            <b>A collective has been detected.</b>
            <br />
            Photo, video, BMX and cloth. Proceed with caution.
          </p>
        </div>
        <div className="dialog-actions">
          <button className="btn" onClick={close} autoFocus>
            OK
          </button>
          <button className="btn" onClick={close}>
            Let me in
          </button>
        </div>
      </div>
    </div>
  );
}
