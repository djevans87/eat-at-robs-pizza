export default function Footer() {
    return (
        <footer className="border-t">
            <div className="mx-auto max-w-6xl px-4 py-6 text-sm grid sm:grid-cols-3 gap-4">
                <div>
                    <div className="font-semibold">Rob&apos;s Pizza</div>
                    <div>eatrobspizza.com</div>
                </div>
                <div>
                    <div className="font-semibold">Visit / Call</div>
                    <div>102 N Clinton St #4, Stockbridge, Mi 49285</div>
                    <div>(517) 851-8402</div>
                </div>
                <div>
                    <div className="font-semibold">Hours</div>
                    <div>Mon–Thu 11:00–9:00</div>
                    <div>Fri–Sat 11:00–10:00</div>
                    <div>Sun 2:00–9:00</div>
                </div>
            </div>
        </footer>
    );
}
