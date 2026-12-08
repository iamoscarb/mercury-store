import { Card } from "../ui/card";

interface Props {
    icon: any;
    title: string;
    description: string;
}

export const CustomInfoCard = ({ icon, title, description }: Props) => {
    return (
        <Card className="h-full flex flex-col items-center bg-neutral-200 py-15 px-8">
            <div className="bg-black rounded-full w-25 h-25 flex items-center justify-center">
                {icon}
            </div>

            <h2 className="font-oswald uppercase text-6xl md:text-5xl font-medium cursor-default text-center my-5">{title}</h2>

            <p className="font-roboto text-xl md:text-base text-center cursor-default">{description}</p>
        </Card>
    )
}
