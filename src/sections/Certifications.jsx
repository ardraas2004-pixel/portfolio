
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import {
    Award,
    BookOpen,
    ExternalLink,
    GraduationCap,
    Sparkles,
    X,
} from 'lucide-react'

import {
    CERTIFICATIONS,
    CURRENT_LEARNING,
} from '../data/certifications'

const Certifications = () => {
    const [selectedCertificate, setSelectedCertificate] =
        useState(null)

    return (
        <section
            id="certifications"
            className="relative isolate overflow-hidden bg-[#151020] px-5 py-24 text-[#F8F4FC] md:px-8 lg:py-32"
        >
            {/* Cosmic background effects */}
            <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-[#9B5DE5]/15 blur-[120px]" />

            <div className="pointer-events-none absolute -right-40 bottom-10 -z-10 h-96 w-96 rounded-full bg-[#F15BB5]/10 blur-[120px]" />

            <div className="mx-auto max-w-6xl">

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto mb-16 max-w-3xl text-center"
                >
                    <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#9B5DE5]/30 bg-[#2B1748]/50 px-5 py-2 text-sm text-[#C8A2FF]">
                        <Sparkles size={15} />
                        MY ACHIEVEMENTS
                    </span>

                    <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                        Learning &{' '}
                        <span className="bg-gradient-to-r from-[#C8A2FF] via-[#9B5DE5] to-[#F15BB5] bg-clip-text text-transparent">
                            Achievements
                        </span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#C8BDD6]">
                        Every learning experience is another step
                        towards becoming a better developer.
                    </p>
                </motion.div>

                {/* Current Learning */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative mb-20 overflow-hidden rounded-3xl border border-[#9B5DE5]/40 bg-[#20162E]/80 p-7 shadow-[0_0_40px_rgba(155,93,229,0.12)] backdrop-blur-xl md:p-10"
                >
                    <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#9B5DE5]/15 blur-[70px]" />

                    <div className="relative z-10 grid items-center gap-8 md:grid-cols-[auto_1fr]">

                        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#C8A2FF]/30 bg-[#2B1748] text-[#C8A2FF] shadow-[0_0_25px_rgba(155,93,229,0.2)]">
                            <BookOpen size={38} />
                        </div>

                        <div>
                            <div className="mb-3 flex flex-wrap items-center gap-3">
                                <span className="rounded-full border border-[#C8A2FF]/30 bg-[#9B5DE5]/15 px-3 py-1 text-xs font-medium text-[#C8A2FF]">
                                    {CURRENT_LEARNING.status}
                                </span>

                                <span className="text-xs text-[#C8BDD6]">
                                    Professional Training
                                </span>
                            </div>

                            <h3 className="text-2xl font-bold md:text-3xl">
                                {CURRENT_LEARNING.title}
                            </h3>

                            <p className="mt-2 font-medium text-[#C8A2FF]">
                                {CURRENT_LEARNING.organization}
                            </p>

                            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#C8BDD6]">
                                {CURRENT_LEARNING.description}
                            </p>

                            <div className="mt-6 flex flex-wrap gap-2">
                                {CURRENT_LEARNING.technologies.map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-full border border-[#49345F] bg-[#2B1748]/60 px-3 py-2 text-xs text-[#DCCCF1]"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <p className="mt-5 flex items-center gap-2 text-sm text-[#9B90A8]">
                                <GraduationCap size={17} />
                                {CURRENT_LEARNING.location}
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Certificate Gallery */}
                <div className="mb-10 text-center">
                    <h3 className="text-2xl font-bold md:text-3xl">
                        My Certificates
                    </h3>

                    <p className="mt-3 text-sm text-[#C8BDD6]">
                        Professional courses, certifications and achievements.
                    </p>
                </div>

                {CERTIFICATIONS.length > 0 ? (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {CERTIFICATIONS.map((certificate, index) => (
                            <motion.article
                                key={certificate.id}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                className="overflow-hidden rounded-2xl border border-[#49345F] bg-[#20162E] transition duration-300 hover:-translate-y-2 hover:border-[#9B5DE5] hover:shadow-[0_15px_40px_rgba(155,93,229,0.16)]"
                            >
                                <img
                                    src={certificate.image}
                                    alt={certificate.title}
                                    className="h-48 w-full bg-[#2B1748] object-cover"
                                />

                                <div className="p-6">
                                    <div className="mb-3 flex items-center gap-2 text-[#C8A2FF]">
                                        <Award size={19} />
                                        <span className="text-xs">
                                            {certificate.issueDate}
                                        </span>
                                    </div>

                                    <h4 className="text-lg font-bold">
                                        {certificate.title}
                                    </h4>

                                    <p className="mt-2 text-sm text-[#C8BDD6]">
                                        {certificate.issuer}
                                    </p>

                                    <div className="mt-5 flex flex-wrap gap-3">
                                        <button
                                            onClick={() => setSelectedCertificate(certificate)}
                                            className="rounded-full bg-gradient-to-r from-[#7137A8] to-[#9B5DE5] px-5 py-2 text-sm font-medium transition hover:brightness-110"
                                        >
                                            View Certificate
                                        </button>

                                        {certificate.credentialUrl && (
                                            <a
                                                href={certificate.credentialUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-1 text-sm text-[#C8A2FF]"
                                            >
                                                Verify <ExternalLink size={14} />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-3xl border border-dashed border-[#9B5DE5]/40 bg-[#20162E]/40 px-6 py-14 text-center">
                        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#2B1748] text-[#C8A2FF]">
                            <Award size={32} />
                        </div>

                        <h4 className="text-xl font-semibold">
                            New Achievements Coming Soon
                        </h4>

                        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#C8BDD6]">
                            My learning journey is ongoing. This space
                            will showcase my certificates and achievements
                            as I continue growing in technology.
                        </p>
                    </div>
                )}

                {/* Closing message */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20 text-center"
                >
                    <Sparkles className="mx-auto mb-4 text-[#FFD6A5]" size={25} />

                    <p className="text-lg font-medium text-[#C8A2FF]">
                        Always Learning. Always Growing.
                    </p>
                </motion.div>

            </div>

            {/* Certificate Preview Modal */}
            <AnimatePresence>
                {selectedCertificate && (
                    <motion.div
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#100D18]/90 p-5 backdrop-blur-md"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedCertificate(null)}
                    >
                        <motion.div
                            role="dialog"
                            aria-modal="true"
                            aria-label="Certificate preview"
                            className="relative w-full max-w-3xl rounded-2xl border border-[#9B5DE5]/50 bg-[#20162E] p-5"
                            initial={{ scale: 0.92, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.92, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedCertificate(null)}
                                aria-label="Close certificate preview"
                                className="absolute right-4 top-4 z-10 rounded-full bg-[#2B1748] p-2 text-[#F8F4FC]"
                            >
                                <X size={20} />
                            </button>

                            <img
                                src={selectedCertificate.image}
                                alt={selectedCertificate.title}
                                className="max-h-[70vh] w-full rounded-xl object-contain"
                            />

                            <h3 className="mt-5 text-lg font-semibold">
                                {selectedCertificate.title}
                            </h3>

                            <p className="mt-2 text-sm text-[#C8BDD6]">
                                {selectedCertificate.issuer}
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}

export default Certifications
