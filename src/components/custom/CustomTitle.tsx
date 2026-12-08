interface Props {
    text: string;
}
export const CustomTitle = ({ text }: Props) => {
    return (
        <h1 className="cursor-default font-oswald uppercase text-4xl md:text-5xl lg:text-7xl font-[450] md:font-medium text-center whitespace-normal break-normal">
            {text}
        </h1>
    )
}
