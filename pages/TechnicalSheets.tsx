
import React, { useState, useEffect, useMemo } from 'react';
import { useSeo } from '../lib/seo';
import { FileText, ArrowLeft, ArrowUpRight, Search, AlertCircle, RotateCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Loader from '../components/Loader';

interface Sheet {
    id: string;
    name: string;
    url: string;
    date: string;
}

const TechnicalSheets: React.FC = () => {
  useSeo({ title: 'Fichas de seguridad de productos fitosanitarios | AgroMayen', description: 'Consulta y descarga las fichas de seguridad y documentación técnica de los productos fitosanitarios que distribuye AgroMayen en Palma del Río.', path: '/fichas-seguridad' });
    const [sheets, setSheets] = useState<Sheet[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);

    const filteredSheets = useMemo(() => {
        const query = debouncedSearchTerm.trim().toLowerCase();

        if (!query) {
            return sheets;
        }

        return sheets.filter((sheet) =>
            sheet.name.toLowerCase().includes(query)
        );
    }, [debouncedSearchTerm, sheets]);

    useEffect(() => {
        fetchSheets();
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
        }, 300);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    const fetchSheets = async () => {
        setIsLoading(true);
        setLoadError(false);
        try {
            const isLocalHost = typeof window !== 'undefined' && ['localhost', '127.0.0.1'].includes(window.location.hostname);
            const endpoints = isLocalHost
                ? [
                    '/.netlify/functions/sheets',
                    'http://127.0.0.1:8888/.netlify/functions/sheets',
                    'http://localhost:8888/.netlify/functions/sheets'
                ]
                : ['/.netlify/functions/sheets'];

            let lastError: unknown = null;

            for (const endpoint of endpoints) {
                try {
                    const response = await fetch(endpoint, { headers: { Accept: 'application/json' } });
                    if (!response.ok) {
                        lastError = new Error(`HTTP ${response.status} ${response.statusText}`);
                        continue;
                    }

                    const data = await response.json();
                    setSheets(Array.isArray(data) ? data : []);
                    return;
                } catch (error) {
                    lastError = error;
                }
            }

            console.error('Failed to load sheets from all endpoints:', lastError);
            setLoadError(true);
        } catch (error) {
            console.error('Error fetching sheets:', error);
            setLoadError(true);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-paper">
            <div className="max-w-5xl mx-auto px-6 py-12 lg:py-16">
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-warm-gray hover:text-ink font-medium transition-colors"
                >
                    <ArrowLeft size={18} />
                    Volver al inicio
                </Link>

                <div className="mt-12 mb-10 grid gap-8 md:grid-cols-[1fr_20rem] md:items-end">
                    <div>
                        <h1 className="font-display font-bold text-4xl md:text-[3.25rem] leading-[1.02] text-ink mb-4">
                            Fichas de Seguridad
                        </h1>
                        <p className="text-lg text-warm-gray leading-relaxed max-w-[58ch]">
                            Consulta y descarga toda la documentación técnica de nuestros productos.
                            Actualizado de forma oficial para cumplir con la normativa vigente.
                        </p>
                    </div>

                    <div className="relative">
                        <label htmlFor="sheet-search" className="sr-only">Buscar producto</label>
                        <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-warm-gray" aria-hidden="true" />
                        <input
                            id="sheet-search"
                            type="search"
                            className="block w-full pl-11 pr-4 py-3.5 rounded-md border border-line bg-white text-ink placeholder:text-warm-gray focus:outline-none focus:border-brand-dark focus:ring-2 focus:ring-brand-lime/60 transition"
                            placeholder="Buscar producto..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <AnimatePresence>
                    {isLoading && <Loader key="sheets-loader" label="Cargando fichas de seguridad" />}
                </AnimatePresence>

                {!isLoading && !loadError && filteredSheets.length > 0 && (
                    <>
                        <p className="text-sm text-warm-gray mb-3 tabular" aria-live="polite">
                            {filteredSheets.length} {filteredSheets.length === 1 ? 'ficha' : 'fichas'}
                        </p>
                        <ul className="bg-white border border-line rounded-lg divide-y divide-line">
                            {filteredSheets.map((sheet) => (
                                <li key={sheet.id}>
                                    <a
                                        href={sheet.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex items-center gap-4 px-5 py-4 hover:bg-paper transition-colors"
                                    >
                                        <FileText size={20} strokeWidth={1.75} className="text-brand-leaf flex-shrink-0" aria-hidden="true" />
                                        <span className="flex-1 min-w-0">
                                            <span className="block font-semibold text-ink truncate">{sheet.name}</span>
                                            <span className="block text-sm text-warm-gray tabular">Actualizado: {sheet.date}</span>
                                        </span>
                                        <span className="hidden sm:inline text-sm font-semibold text-brand-dark group-hover:text-ink">
                                            Ver Ficha Técnica
                                        </span>
                                        <ArrowUpRight size={18} className="text-brand-dark group-hover:text-ink transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 flex-shrink-0" aria-hidden="true" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </>
                )}

                {!isLoading && loadError && (
                    <div className="py-16 px-6 border border-line rounded-lg bg-white text-center" role="alert">
                        <AlertCircle size={32} strokeWidth={1.5} className="mx-auto mb-4 text-brand-dark" aria-hidden="true" />
                        <h2 className="font-display text-xl font-bold text-ink mb-2">No hemos podido cargar las fichas</h2>
                        <p className="text-warm-gray max-w-md mx-auto mb-6">
                            Ha fallado la conexión con el servidor de documentos. Vuelve a intentarlo en unos segundos.
                            Si el problema continúa, escríbenos a{' '}
                            <a href="mailto:info.agromayen@gmail.com" className="text-brand-dark underline hover:text-ink">info.agromayen@gmail.com</a>{' '}
                            y te enviamos la ficha que necesites.
                        </p>
                        <button
                            type="button"
                            onClick={fetchSheets}
                            className="inline-flex items-center gap-2 bg-ink text-white px-6 py-3 rounded-md font-semibold hover:bg-brand-forest transition-colors"
                        >
                            <RotateCw size={16} aria-hidden="true" />
                            Reintentar
                        </button>
                    </div>
                )}

                {!isLoading && !loadError && sheets.length === 0 && (
                    <div className="py-16 px-6 border border-line rounded-lg bg-white text-center">
                        <FileText size={32} strokeWidth={1.5} className="mx-auto mb-4 text-warm-gray" aria-hidden="true" />
                        <h2 className="font-display text-xl font-bold text-ink mb-2">Todavía no hay fichas publicadas</h2>
                        <p className="text-warm-gray max-w-md mx-auto">
                            Si necesitas la ficha de un producto, escríbenos a{' '}
                            <a href="mailto:info.agromayen@gmail.com" className="text-brand-dark underline hover:text-ink">info.agromayen@gmail.com</a>{' '}
                            o llámanos al{' '}
                            <a href="tel:+34673263990" className="text-brand-dark underline hover:text-ink whitespace-nowrap">+34 673 26 39 90</a>.
                        </p>
                    </div>
                )}

                {!isLoading && !loadError && sheets.length > 0 && filteredSheets.length === 0 && (
                    <div className="py-16 px-6 border border-dashed border-line rounded-lg bg-white text-center">
                        <Search size={32} strokeWidth={1.5} className="mx-auto mb-4 text-warm-gray" aria-hidden="true" />
                        <h2 className="font-display text-xl font-bold text-ink mb-2">No se han encontrado resultados</h2>
                        <p className="text-warm-gray max-w-sm mx-auto mb-6">
                            No hemos podido encontrar ninguna ficha que coincida con «{debouncedSearchTerm.trim()}».
                            Intenta con otros términos o revisa la ortografía.
                        </p>
                        <button
                            type="button"
                            onClick={() => { setSearchTerm(''); setDebouncedSearchTerm(''); }}
                            className="font-semibold text-brand-dark underline underline-offset-[6px] hover:text-ink"
                        >
                            Ver todas las fichas
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TechnicalSheets;
