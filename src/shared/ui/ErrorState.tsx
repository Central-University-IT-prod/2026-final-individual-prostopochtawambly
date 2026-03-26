type ErrorStateProps = {
    title?: string;
    message?: string;
};
export default function ErrorState({title = "Кажется, возникла ошибка...", message='Вернитесь на главную и попробуйте снова'}: ErrorStateProps) {
    return (
        <div className="min-h-64 flex items-center justify-center px-4">
            <div className="w-full max-w-xl rounded-2xl border border-border bg-panel p-8">
                <h2 className="text-2xl font-extrabold text-danger">{title}</h2>
                <p className="mt-4 text-panel-text-secondary">{message}</p>
            </div>
        </div>
    )
}