export default function ErrorBox({ message }) {
  return (
    <div className="bg-red-50 text-red-800 border border-red-100 p-3 rounded">
      <strong>Error:</strong> {message}
    </div>
  );
}
