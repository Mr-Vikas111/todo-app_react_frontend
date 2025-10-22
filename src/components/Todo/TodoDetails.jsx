import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { replace, useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../../services/axios";
import { Button, Center, Container, Spinner, Text, useColorModeValue, useToast } from "@chakra-ui/react";
import { AddUpdateTodoModal } from "./AddUpdateTodoModal";

export const TodoDetails = () => {
    const [todo, setTodo] = useState({});
    const [loading, setLoading] = useState(true);
    const isMounted = useRef(false);
    const {todoId} = useParams();

    const navigate = useNavigate();
    const background = useColorModeValue("grey.300","grey.600");
    const toast = useToast();

    useEffect(() => {
        if (isMounted.current) return;
        fetchTodo();
        isMounted.current = true;
    },[todoId]);

    const fetchTodo = () => {
        setLoading(true)
        axiosInstance.get(`/todo/${todoId}`)
        .then((res) =>{
            setTodo(res.data)
        }).catch((error) =>{
            console.log(error)
        }).finally(() =>{
            setLoading(false)
        });
    }

    const deleteTodo = () =>{
        setLoading(true)
        axiosInstance.delete(`/todo/${todoId}`)
        .then(() =>{
            toast({
                    title:"Todo Deleted",
                    status: "success",
                    isClosable: true,
                    direction: 1500
                });
                navigate('/');

                
        }). catch ((error) => {
            console.log(error);
            toast({
                title:"Could'nt deleted todo",
                status: "error",
                isClosable: true,
                direction: 2000
                })
        }).finally (() =>
        setLoading(false))
    }

    if (loading) {
        return (
            <Container mt={6}>
                <Center mt={6}>
                    <Spinner
                        thickness='4px'
                        speed='0.65s'
                        emptyColor='green.200'
                        color='green.500'
                        size='xl'/>

                </Center>

            </Container>
        )
    };
    
    return (
        <>
        <Container mt={6}>
            <Button colorScheme="gray" onClick={() => navigate('/',{replace:true})}>
                Back
            </Button>
        </Container>
        <Container
            bg={background}
            minHeight="7rem"
            my={3}
            p={3}
            rounded="lg"
            alignItems="center"
            justifyContent="space-between"
            >
                <Text fontSize={22}>{todo.title}</Text>
                <Text bg="gray.500" mt={2} p={2} rounded="lg">
                    {todo.description}
                </Text>
                <AddUpdateTodoModal
                    my={3}
                    editable={true}
                    defaultValues={{title:todo.title,description:todo.description,status:todo.status}}

                    onSuccess={fetchTodo}
                />
                <Button isLoading={loading} colorScheme="red" width="100%" onClick={deleteTodo}>
                    Delete
                </Button>
        </Container>
        </>
    )
}
