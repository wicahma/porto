import LoginForm from "@/components/molecules/forms/LoginForm";

interface LoginPageProps {
  errorMessage?: string;
}

const LoginPage: React.FC<LoginPageProps> = ({ errorMessage }) => {
  return <LoginForm errorMessage={errorMessage} />;
};

export default LoginPage;
