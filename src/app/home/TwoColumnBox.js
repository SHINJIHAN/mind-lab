'use client';

import InfoBox from "./InfoBox";
import PlayerContainer from "./PlayerContainer";

export default function TwoColumnBox({ topValue, token }) {
  return (
    <div
      className="
        relative mt-[-70px] z-10 h-53 overflow-hidden flex box-border
        bg-white border border-gray-300 rounded-lg shadow-lg
      "
    >
      <div className="flex w-full h-full">
        <div className="flex-1 border-r border-gray-300 box-border">
          <InfoBox />
        </div>
        <div className="flex-1 box-border">
          <PlayerContainer token={token} />
        </div>
      </div>
    </div>
  );
}
