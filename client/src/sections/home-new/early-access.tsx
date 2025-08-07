import { ArrowRight, Zap } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { CustomButton } from '@/components/custom-button'
import { vector } from '@/assets/svg'

export default function EarlyAccess() {
    return (
        <section className="relative min-h-[400px] bg-royalBlue overflow-hidden">
            {/* Background decorative shapes */}
            <div className="absolute inset-0">
                <img src={vector} alt="BuildAI" className='absolute w-[200px] top-10 left-2/3' />
            </div>

            {/* Main content */}
            <div className="relative z-10 flex flex-col items-center justify-center min-h-[400px] px-6 py-16 text-center">
                {/* Lightning icon */}
                <div className="mb-[29px] flex items-center justify-center w-16 h-16 bg-white/10 rounded-full backdrop-blur-sm border border-blue-500/20">
                    <Zap className="w-8 h-8 text-white " />
                </div>

                {/* Main heading */}
                <h1 className="mb-5 text-4xl md:text-5xl font-bold text-white">
                    Ready to Build Smarter?
                </h1>

                {/* Subtitle */}
                <p className="mb-[41px] text-[20px] text-lightGray">
                    Join our early access program and get premium features at launch pricing.
                </p>

                {/* Action buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <CustomButton
                        bgColor='white'
                        textColor='royalBlue'
                        className="text-[20px] flex items-center font-semibold px-8 py-4 rounded-full group"
                    >
                        Get Early Access
                        <ArrowRight className='mt-1 ml-1 group-hover:ml-2 duration-500' />
                    </CustomButton>
                    <CustomButton
                        variant="outlined"
                        borderColor='yellow'
                        className="hover:bg-yellow-400 text-[20px] hover:scale-105 duration-500 font-semibold px-9 py-4 rounded-full bg-transparent"
                    >
                        View Features First
                    </CustomButton>
                </div>

                {/* Disclaimer text */}
                <p className="text-sm md:text-base text-lightGray">
                    No credit card required • 14-day free trial • Cancel anytime
                </p>
            </div>
        </section>
    )
}
