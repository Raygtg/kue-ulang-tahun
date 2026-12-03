import AuthLayout from "@/components/shop/auth/AuthLayout";
import ResetPasswordForm from "@/components/shop/auth/ResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <AuthLayout
      eyebrow="Hampir selesai"
      title="Buat password baru"
      subtitle="Password baru ini bakal dipakai buat login selanjutnya."
    >
      <ResetPasswordForm />
    </AuthLayout>
  );
}