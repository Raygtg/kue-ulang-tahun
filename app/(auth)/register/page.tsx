import AuthLayout from "@/components/shop/auth/AuthLayout";
import RegisterForm from "@/components/shop/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthLayout
      eyebrow="Mulai perjalananmu"
      title="Buat akun baru"
      subtitle="Daftar untuk mulai memesan kue custom favoritmu."
    >
      <RegisterForm />
    </AuthLayout>
  );
}
