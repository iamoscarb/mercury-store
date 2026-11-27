import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group"

interface Props {
    placeholder: string;
    id: string;
    startAddon: any;
    endAddon: any;
}
export const CustomInputGroup = ({ startAddon, endAddon, id, placeholder }: Props) => {
    return (
        <InputGroup className="border-0! outline-none! focus:outline-none! focus-visible:outline-none! ring-0! focus:ring-0! focus-visible:ring-0! shadow-none!">
            <InputGroupInput id={id} placeholder={placeholder} />
            <InputGroupAddon>
                {startAddon}
            </InputGroupAddon>
            <InputGroupAddon align="inline-end">
                {endAddon}
            </InputGroupAddon>
        </InputGroup>
    )
}
