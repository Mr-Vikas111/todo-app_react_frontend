import { Button, 
    Flex, 
    FormControl, 
    FormErrorMessage, 
    Heading, Input, 
    useColorModeValue, 
    useToast
} from '@chakra-ui/react'

import { useForm } from 'react-hook-form'

import { useNavigate } from 'react-router-dom';
import { ThemeToggler } from '../Theme/ThemeToggler';
import { useAuth } from '../../hooks/useAuth';

export const Login = () => {
    const {

        handleSubmit,
        register,
        formState:{errors, isSubmitting}
    } = useForm();

    const navigate = useNavigate();

    const {login} = useAuth();

    const toast = useToast();

    const onSubmit = async (values) =>{
        console.log(values)
        try {
            await login(values.username, values.password)
        } catch (error){

            console.log("errors", error)
            toast({
                title: "Invalid username or password",
                status:"error",
                isClosable: true,
                duration: 1500
            })
        }
    }
   

  return <Flex height="100vh" align="center" justifyContent="center">
    <Flex
    direction="column"
    alignItems="center"
    background = {useColorModeValue('gray.100','gray.700')}
    p={12}
    rounded={6}
    >
        <Heading mb={6}>Login</Heading>
        <form onSubmit={handleSubmit(onSubmit)}> 
            <FormControl isInvalid={errors.username}>
                <Input
                placeholder='Username'
                background = {useColorModeValue('gray.300','gray.600')}
                type="username"
                size="lg"
                mt={6}
                {...register("username",{
                    required: "This is requored field"
                })}
                />

                <FormErrorMessage>
                    {errors.username && errors.username.message}
                </FormErrorMessage>

            </FormControl>

            <FormControl isInvalid={errors.password}>
                <Input
                placeholder='Password'
                background = {useColorModeValue('gray.300','gray.600')}
                type="password"
                size="lg"
                mt={6}
                {...register("password",{
                    required: "This is requored field"
                })}
                />

                <FormErrorMessage>
                    {errors.password && errors.password.message}
                </FormErrorMessage>

            </FormControl>

            <Button 
                isLoading={isSubmitting}
                loadingText="Loging in ..."
                width="100%" 
                colorScheme='"green' 
                variant="outline" 
                mt={6}
                mb={6}
                type="submit"
            
            >Login</Button>

            <ThemeToggler/>
            
            <Button onClick={() => navigate("/register", {replace: true})} width="100%" colorScheme='"gray' variant="outline" mt={6}>
                Register Instead</Button>
        </form>

    </Flex>
  </Flex>
};
