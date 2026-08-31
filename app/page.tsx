import { LangProvider } from "@/lib/lang-context";
import PortfolioClient from "@/components/PortfolioClient";

export default function Home() {
  return (
    <LangProvider>
      <PortfolioClient />
    </LangProvider>
  );
}
