import SmoothScroll from "@/components/SmoothScroll";
import Opening from "@/components/Opening";
import CloudCompliments from "@/components/CloudCompliments";
import SpamMessages from "@/components/SpamMessages";
import FlowerField from "@/components/FlowerField";
import EnvelopeRain from "@/components/EnvelopeRain";
import ProtectionPromise from "@/components/ProtectionPromise";
import LoveCounter from "@/components/LoveCounter";
import DandelionWish from "@/components/DandelionWish";
import NameInput from "@/components/NameInput";
import FakeLoading from "@/components/FakeLoading";
import FinalLetter from "@/components/FinalLetter";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="flex flex-col w-full overflow-x-hidden">
        <Opening />
        <CloudCompliments />
        <SpamMessages />
        <FlowerField />
        <EnvelopeRain />
        <ProtectionPromise />
        <LoveCounter />
        <DandelionWish />
        <NameInput />
        <FakeLoading />
        <FinalLetter />
      </main>
    </SmoothScroll>
  );
}
