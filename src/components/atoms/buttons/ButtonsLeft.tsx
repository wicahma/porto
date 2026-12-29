"use client";
import { Chat } from "@/assets/svg/chat";
import { Download } from "@/assets/svg/download";
import ButtonBig from "@/components/atoms/buttons/ButtonBig";
import { useButtonsLeft } from "@/hooks/ui/use-buttons-left";

const ButtonsLeft = ({
  simpleView = false,
}: Readonly<{
  simpleView?: boolean;
}>) => {
  const { isGenerating, handleDownloadCV, handleRedirectToEmail } =
    useButtonsLeft();

  if (simpleView) {
    return (
      <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
        <button
          type="button"
          onClick={handleRedirectToEmail}
          className="cursor-pointer hoverable bg-[var(--flare)] hover:bg-[var(--flare)] text-white flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold transition-transform hover:scale-105"
        >
          <Chat className="w-5 h-4" />
          <span>Open to discuss</span>
        </button>
        <button
          type="button"
          onClick={handleDownloadCV}
          disabled={isGenerating}
          className="cursor-pointer hoverable bg-[var(--ink-725)] hover:bg-[var(--ink-620)] border border-neutral-700/60 text-white flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold transition-transform hover:scale-105"
        >
          <Download className="w-4 h-4" />
          <span>{isGenerating ? "Generating..." : "Download CV"}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="md:px-3.5 mt-5 gap-2 flex justify-between">
      <ButtonBig
        onClick={handleRedirectToEmail}
        className="hoverable bg-red-600 flex gap-3 justify-center items-center"
      >
        <Chat className="md:w-7 md:h-7 w-5 h-5" /> Open to discuss
      </ButtonBig>
      <ButtonBig
        className="hoverable bg-[var(--ink-640)]"
        onClick={handleDownloadCV}
        disabled={isGenerating}
      >
        {isGenerating ? "Generating..." : "Download CV"}
      </ButtonBig>
    </div>
  );
};

export default ButtonsLeft;
