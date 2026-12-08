import { Logo } from "@/shared/Logo/Logo"
import { useForm, type SubmitHandler } from "react-hook-form"
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { z } from 'zod';
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
    email: z.string().email(),
});

type FormFields = z.input<typeof schema>

export const Subscriber = () => {
    const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<FormFields>(
        {
            defaultValues: {
                email: 'test@gmail.com'
            },
            resolver: zodResolver(schema)
        }
    );

    const onSubmit: SubmitHandler<FormFields> = async (data) => {
        try {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            console.log(data);
        } catch (error) {
            setError("email", {
                message: 'This email is already taken'
            })
        }
    }

    return (
        <div className="flex flex-col items-center justify-center">
            <Logo version="full" />
            <div>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Input {...register("email")} id="email" type="text" placeholder="Correo Electrónico" className="tex-center" />
                    {errors.email &&
                        <p className="text-red-500">{errors.email.message}</p>}
                    <Button disabled={isSubmitting} className="w-full mt-5">
                        {isSubmitting ? 'Eviando' : 'Enviar'}
                    </Button>
                </form>
            </div>
        </div>
    )
}


