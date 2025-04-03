import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import {useForm} from "react-hook-form";
import { Button } from "@/components/ui/button.tsx"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form.tsx"
import { Input } from "@/components/ui/input.tsx"
import {PasswordInput} from "@/login/components/PasswordInput.tsx";
import {useNavigate} from "react-router";
import {useAuth} from "@/contexts/auth.ts";

const formSchema = z.object({
    email: z.string().email({message: "%%Invalid email"}),
    password: z.string().min(1, { message: "%%Password cannot be empty" }),
})

export function SignInForm() {
    const { login, loading, error } = useAuth();
    const navigate = useNavigate();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: ""
        }
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        const loggedIn = await login(values.email, values.password);

        if (loggedIn) {
            navigate('/', { replace: true }); // Use replace: true to prevent going back to login page
        } else {
            // Error state is handled by the context error state and displayed below
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>%%Email</FormLabel>
                            <FormControl>
                                <Input placeholder="%%name@example.org" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>%%Password</FormLabel>
                            <FormControl>
                                <PasswordInput
                                    autoComplete="current-password"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {error && (
                    <div className="text-red-600 text-sm p-2 bg-red-100 border border-red-400 rounded">
                        {"%%Login failed. Please check credentials."}
                    </div>
                )}

                <Button className="cursor-pointer" type="submit" disabled={loading}>
                    {loading ? "%%Logging in..." : "%%Submit"}
                </Button>
            </form>
        </Form>
    )
}