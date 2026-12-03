
const NOTIFY_EMAIL = "sureshraja6969@gmail.com";

export const FONT = {
  fontFamily: "'Anek Tamil', sans-serif",
};

export const focusRing =
  "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD900] focus-visible:ring-offset-2";

export const inputCls = (hasError = false) =>
  `w-full rounded-xl border ${
    hasError
      ? "border-red-500 bg-red-50"
      : "border-[#A90016]/20 bg-white"
  } px-4 py-3 text-[#2b0a07] outline-none transition placeholder:text-gray-400 focus:border-[#A90016] focus:ring-2 focus:ring-[#A90016]/15 ${focusRing}`;

export const aria = (id, error, required = false) => ({
  id,
  required,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${id}-error` : undefined,
});

export const makeRef = (prefix = "REF") => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).slice(2, 7).toUpperCase();

  return `${prefix}-${timestamp}-${random}`;
};

export async function sendForm(payload) {
  const response = await fetch(
    `https://formsubmit.co/ajax/${NOTIFY_EMAIL}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    }
  );

  const result = await response.json();

  if (!response.ok || result.success === "false") {
    throw new Error(result.message || "Form submission failed");
  }

  return result;
}

export function Field({
  id,
  label,
  error,
  hint,
  required = true,
  children,
}) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-bold text-[#5e0f08]"
      >
        {label}
        {required && (
          <span className="ml-1 text-red-600">*</span>
        )}
      </label>

      {children}

      {hint && !error && (
        <p className="mt-1.5 text-xs text-gray-500">
          {hint}
        </p>
      )}

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-sm font-semibold text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export function SmartImage({
  src,
  alt = "",
  className = "",
  ...props
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      {...props}
    />
  );
}
