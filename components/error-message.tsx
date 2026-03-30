interface ErrorMessageProps {
  message: string;
}
export const ErrorMessage = ({ message }: ErrorMessageProps) => {
  return (
    <p className="text-sm text-destructive" role="alert">
      {message}
    </p>
  );
};
