import LoginPage from "@/components/organisms/LoginPage";
import { loginErrorMessage } from "@/utils/helper/auth";

export const metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

const page = async ({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) => {
  const sp = await searchParams;
  return <LoginPage errorMessage={loginErrorMessage(sp.error)} />;
};

export default page;
