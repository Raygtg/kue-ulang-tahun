import AuthLayout from "@/components/shop/auth/AuthLayout";
import ForgotPasswordForm from "@/components/shop/auth/ForgotPasswordForm";

export default function LupaPasswordPage() {
  return (
    <AuthLayout
      eyebrow="Lupa password?"
      title="Reset password kamu"
      subtitle="Masukin email kamu, nanti kami kirim link buat bikin password baru."
    >
      <ForgotPasswordForm />
    </AuthLayout>
  );
}