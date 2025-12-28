

interface EnrolmentCardProps {
    title: string;
    description: string;
}

const EnrolmentRequestCard = ({title, description} : EnrolmentCardProps) => {
    return (
        <div className="p-4 bg-red-400 rounded-lg transition-all duration-300 east-out hover:scale-[1.02] active:scale-[0.98]">
            <p className="text-[12px] leading-4 tracking-[0.015em] font-mono font-bold text-white/80">VCE-SM12</p>
            <h5 className="font-poly-sans-bulky text-[18px] font-bold leading-6 text-white">VCE Specialist Mathematics 1/2</h5>
            <div className="mt-4 flex items-center justify-between">
                <p className="font-inter text-[12px] leading-4 tracking-[0.015em] font-semibold text-white/80">5/28 complete</p>
                <p className="font-inter text-[12px] leading-4 tracking-[0.015em] font-semibold text-white/80">18%</p></div>
        </div>
    )
}

export default EnrolmentRequestCard