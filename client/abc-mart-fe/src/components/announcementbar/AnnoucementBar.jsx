import React from "react";

export default function AnnoucementBar() {
  return (
    <div className="w-full bg-primary-green h-12 grid-cols-3 content-center grid grid-flow-row ">
      <div className="flex content-center justify-center gap-2">
        <i class="fa-regular fa-circle-check"></i> <p>100% Authentic</p>
      </div>
      <div className="flex content-center justify-center gap-2">
        <i class="fa-regular fa-truck"></i> <p>Free shipping from 3 million</p>
      </div>
      <div className="flex content-center justify-center gap-2">
        <i class="fa-regular fa-credit-card"></i>
        <p>Become member to receive a 200K voucher</p>
      </div>
    </div>
  );
}
