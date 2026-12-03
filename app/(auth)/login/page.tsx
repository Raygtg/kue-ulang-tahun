import AuthLayout from "@/components/shop/auth/AuthLayout";
import LoginForm from "@/components/shop/auth/LoginForm";

export default function LoginPage() {
  return (
    <AuthLayout
      eyebrow="Selamat datang kembali"
      title="Masuk ke akunmu"
      subtitle="Lanjutkan untuk memesan atau melihat status pesanan kamu."
    >
      <LoginForm />
    </AuthLayout>
  );
}
