"use client";

export default function LoginRequiredModal({
  open,
  onClose,
  redirectTo,
}: {
  open: boolean;
  onClose: () => void;
  redirectTo: string;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-sm w-full text-center">
        <h2 className="text-lg font-semibold mb-2">Login Diperlukan</h2>
        <p className="text-sm text-gray-600 mb-4">
          Silakan login dulu untuk melihat detail ini.
        </p>
        <div className="flex gap-2 justify-center">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded border"
          >
            Batal
          </button>
          
            <a href={`/login?callbackUrl=${encodeURIComponent(redirectTo)}`}
            className="px-4 py-2 rounded bg-blue-600 text-white"
          >
            Login
          </a>
        </div>
      </div>
    </div>
  );
}