import React from 'react';

const PasswordStrength = ({ password = "" }) => {
    const getStrength = (p) => {
        if (!p) return { score: 0, label: "" };
        let score = 0;
        if (p.length > 5) score++;
        if (p.length > 8) score++;
        if (/[0-9]/.test(p) && /[!@#$%^&*]/.test(p)) score++;
        if (/[a-z]/.test(p) && /[A-Z]/.test(p)) score++;

        if (score <= 1) return { score: 1, label: "weak", color: "text-red-500", bg: "bg-red-500" };
        if (score <= 2) return { score: 2, label: "medium", color: "text-amber-500", bg: "bg-amber-500" };
        if (score <= 3) return { score: 3, label: "good", color: "text-emerald-500", bg: "bg-emerald-500" };
        return { score: 4, label: "strong", color: "text-emerald-500", bg: "bg-emerald-500" };
    };

    const { score, label, color, bg } = getStrength(password);

    if (!label) return <div className="h-3.5 -my-2.5"></div>;

    return (
        <div className="flex flex-row items-center gap-3 w-full -mt-2.5 -mb-1.5">
            <div className="flex gap-1 flex-1">
                {[1, 2, 3, 4].map((bar) => (
                    <div
                        key={bar}
                        className={`h-1.5 flex-1 rounded transition-colors duration-200 ${bar <= score ? bg : 'bg-gray-200'}`}
                    ></div>
                ))}
            </div>
            <span className={`text-xs font-bold capitalize min-w-[50px] text-right ${color}`}>{label}</span>
        </div>
    );
};

export default PasswordStrength;