import "./Toast.css";

type ToastProps = {
  message: string;
};

function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div className="toast" role="status">
      {message}
    </div>
  );
}

export default Toast;
