
import { motion } from 'motion/react'

import {
    GraduationCap,
    Code2,
    Rocket,
    Telescope,
    CalendarDays,
    Sparkles,
} from 'lucide-react'

import { JOURNEY } from '../data/journey'

const iconMap = {
    graduation: GraduationCap,
    code: Code2,
    rocket: Rocket,
    telescope: Telescope,
}

const Journey = () => {
    return (
        <section
            id="journey"
            className="relative isolate overflow-hidden bg-[#100D18] px-5 py-24 text-[#F8F4FC] md:px-8 lg:py-32"
        >
            {/* Cosmic background glows */}
            <div
                className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full blur-[120px]"
                style={{ background: 'rgba(155, 93, 229, 0.16)' }}
            />

            <div
                className="pointer-events-none absolute -right-40 bottom-20 -z-10 h-96 w-96 rounded-full blur-[120px]"
                style={{ background: 'rgba(241, 91, 181, 0.10)' }}
            />

            {/* Background decorative star */}
            <div className="pointer-events-none absolute right-[12%] top-28 text-[#C8A2FF]/30">
                <Sparkles size={26} />
            </div>

            <div className="mx-auto max-w-6xl">

                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto mb-20 max-w-3xl text-center"
                >
                    <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#9B5DE5]/30 bg-[#2B1748]/40 px-5 py-2 text-sm font-medium text-[#C8A2FF]">
                        <Sparkles size={15} />
                        MY DEVELOPER STORY
                    </span>

                    <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                        My Journey{' '}
                        <span className="bg-gradient-to-r from-[#C8A2FF] via-[#9B5DE5] to-[#F15BB5] bg-clip-text text-transparent">
                            So Far
                        </span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#C8BDD6] md:text-lg">
                        Every step, every project and every line of code
                        takes me closer to my goals.
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="relative">

                    {/* Timeline connecting line */}
                    <div className="absolute bottom-8 left-[18px] top-8 w-px bg-gradient-to-b from-[#C8A2FF] via-[#9B5DE5] to-[#F15BB5] opacity-60 md:left-1/2 md:-translate-x-1/2" />

                    <div className="space-y-12 md:space-y-16">

                        {JOURNEY.map((item, index) => {
                            const Icon = iconMap[item.icon]
                            const isLeft = index % 2 === 0

                            return (
                                <div
                                    key={item.id}
                                    className="relative grid grid-cols-[38px_minmax(0,1fr)] gap-x-4 md:grid-cols-[1fr_64px_1fr] md:gap-x-0"
                                >

                                    {/* Timeline marker */}
                                    <div className="relative z-10 col-start-1 row-start-1 flex justify-center md:col-start-2">
                                        <motion.div
                                            initial={{ scale: 0.5, opacity: 0 }}
                                            whileInView={{ scale: 1, opacity: 1 }}
                                            viewport={{ once: true, amount: 0.5 }}
                                            transition={{ duration: 0.5 }}
                                            className="flex h-10 w-10 items-center justify-center rounded-full border bg-[#151020] shadow-[0_0_25px_rgba(155,93,229,0.2)] md:h-12 md:w-12"
                                            style={{
                                                borderColor: `${item.accent}99`,
                                                color: item.accent,
                                                boxShadow: `0 0 22px ${item.accent}35`,
                                            }}
                                        >
                                            {Icon && <Icon size={21} />}
                                        </motion.div>
                                    </div>

                                    {/* Timeline card */}
                                    <motion.article
                                        initial={{ opacity: 0, y: 35 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.15 }}
                                        transition={{
                                            duration: 0.65,
                                            delay: index * 0.08,
                                        }}
                                        className={`col-start-2 row-start-1 min-w-0 md:col-span-1 ${isLeft
                                                ? 'md:col-start-1 md:text-right'
                                                : 'md:col-start-3 md:text-left'
                                            }`}
                                    >
                                        <div
                                            className="group relative overflow-hidden rounded-2xl border bg-[#20162E]/80 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-2 md:p-8"
                                            style={{
                                                borderColor: `${item.accent}42`,
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.boxShadow =
                                                    `0 12px 45px ${item.accent}18`
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.boxShadow = 'none'
                                            }}
                                        >

                                            {/* Card background glow */}
                                            <div
                                                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-20 blur-[70px] transition-opacity duration-300 group-hover:opacity-40"
                                                style={{ backgroundColor: item.accent }}
                                            />

                                            <div className="relative z-10">

                                                {/* Number and status */}
                                                <div
                                                    className={`mb-5 flex flex-wrap items-center gap-3 ${isLeft ? 'md:justify-end' : 'md:justify-start'
                                                        }`}
                                                >
                                                    <span
                                                        className="text-xs font-bold tracking-[0.2em]"
                                                        style={{ color: item.accent }}
                                                    >
                                                        MILESTONE {item.number}
                                                    </span>

                                                    <span
                                                        className="rounded-full border px-3 py-1 text-xs"
                                                        style={{
                                                            borderColor: `${item.accent}50`,
                                                            color: item.accent,
                                                            backgroundColor: `${item.accent}12`,
                                                        }}
                                                    >
                                                        {item.status}
                                                    </span>
                                                </div>

                                                {/* Period */}
                                                <div
                                                    className={`mb-4 flex items-center gap-2 text-sm text-[#C8BDD6] ${isLeft ? 'md:justify-end' : 'md:justify-start'
                                                        }`}
                                                >
                                                    <CalendarDays size={15} />
                                                    {item.period}
                                                </div>

                                                {/* Title */}
                                                <h3 className="text-xl font-bold leading-snug text-[#F8F4FC] transition-colors group-hover:text-[#C8A2FF] md:text-2xl">
                                                    {item.title}
                                                </h3>

                                                {/* Institution */}
                                                <p className="mt-3 flex flex-wrap items-center gap-2 text-sm font-medium text-[#C8A2FF]">
                                                    {item.institution}
                                                </p>

                                                {/* Description */}
                                                <p className="mt-5 text-sm leading-7 text-[#C8BDD6] md:text-base">
                                                    {item.description}
                                                </p>

                                                {/* Highlights */}
                                                <div
                                                    className={`mt-6 flex flex-col gap-3 ${isLeft ? 'md:items-end' : 'md:items-start'
                                                        }`}
                                                >
                                                    {item.highlights.map((highlight, i) => (
                                                        <div
                                                            key={i}
                                                            className={`flex items-start gap-3 text-sm text-[#D8CEE2] ${isLeft ? 'md:flex-row-reverse' : ''
                                                                }`}
                                                        >
                                                            <span
                                                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                                                                style={{ backgroundColor: item.accent }}
                                                            />
                                                            <span>{highlight}</span>
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* Future milestone note */}
                                                {item.id === 'future' && (
                                                    <div
                                                        className={`mt-7 flex items-center gap-2 text-sm font-medium text-[#FFD6A5] ${isLeft ? 'md:justify-end' : ''
                                                            }`}
                                                    >
                                                        <Telescope size={17} />
                                                        Always learning. Always growing.
                                                    </div>
                                                )}

                                            </div>
                                        </div>
                                    </motion.article>

                                    {/* Opposite desktop column */}
                                    <div
                                        className={`hidden md:block ${isLeft ? 'md:col-start-3' : 'md:col-start-1'
                                            }`}
                                    />
                                </div>
                            )
                        })}

                    </div>
                </div>

                {/* Closing message */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto mt-24 max-w-2xl text-center"
                >
                    <div className="mb-5 flex justify-center">
                        <div className="rounded-full border border-[#9B5DE5]/40 bg-[#2B1748]/50 p-4 text-[#C8A2FF] shadow-[0_0_30px_rgba(155,93,229,0.2)]">
                            <Rocket size={28} />
                        </div>
                    </div>

                    <h3 className="text-2xl font-bold text-[#F8F4FC] md:text-3xl">
                        The Journey Continues...
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#C8BDD6] md:text-base">
                        Every new challenge is an opportunity to learn,
                        create and grow as a developer.
                    </p>
                </motion.div>

            </div>
        </section>
    )
}

export default Journey
