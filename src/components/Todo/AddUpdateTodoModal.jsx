import { Box, Modal,
    ModalContent,
    ModalOverlay,
    ModalHeader,
    ModalBody,
    Input,
    useColorModeValue,
    Button, FormControl, FormErrorMessage, 
    Textarea, useDisclosure, useToast, 
    ModalCloseButton,
    FormLabel,
    Switch,
    ModalFooter,
    Stack} from '@chakra-ui/react'


import { Controller, useForm } from 'react-hook-form';
import { useParams } from "react-router-dom";
import axiosInstance from "../../services/axios";

export const AddUpdateTodoModal = ({
        editable=false,
        defaultValues={},
        onSuccess = () => {},
        ...rest
        
        }) => {

        const { isOpen, onOpen, onClose } = useDisclosure();
        const toast = useToast();
        const {todoId} = useParams();
        const {handleSubmit, register, control, formState :{errors,isSubmitting}} = useForm(
            {
                defaultValues: {...defaultValues}
            }
        );

        const onSubmit = async (values) =>{
            console.log(values)
            try {
                if (editable){
                    await axiosInstance.put(`/todo/${todoId}`, values);
                } else {
                    await axiosInstance.post(`/todo/create/`,values);
                }
                toast ({
                    title: editable ? "Todo Updated": "Todo Added",
                    status: "success",
                    isClosable: 1500
                })
                onSuccess();
                onClose();
            } catch (error){

                console.log(error);
                toast({
                    title:"Somethind Went Wrong",
                    status: "error",
                    isClosable: true,
                    direction: 1500
                })
            }
        }


        return (
            <>
            <Box {...rest}>
                <Button w="100%" colorScheme='green' onClick={onOpen}>
                    {editable ? "UPDATED TODO" : "ADD TODO"}
                </Button> 
                <Modal
                closeOnOverlayClick={false}
                size="xl"
                onClose={onClose}
                isOpen={isOpen}
                isCentered
                >
                    <ModalOverlay />
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <ModalContent>
                            <ModalHeader>
                                {editable ? "Update Todo" : "Add Todo"}
                            </ModalHeader>
                        
                        <ModalCloseButton />
                        <ModalBody>
                            <FormControl isInvalid={errors.title}>
                                <Input
                                    placeholder='Todo Title'
                                    background = {useColorModeValue('gray.300','gray.600')}
                                    type="text"
                                    varient="filled"
                                    size="lg"
                                    mt={6}
                                    {...register("title",{
                                    required: "This is requored field",
                                    minLength:{
                                        value: 5,
                                        message:"Title must be at least 5 characters"
                                    },
                                    maxLength:{
                                        value: 55,
                                        message:"Title must be at most 55 characters"
                                    },

                                    })}
                                />
                                <FormErrorMessage>
                                    {errors.title && errors.title.message}
                                </FormErrorMessage>
                            </FormControl>
                            <FormControl isInvalid={errors.description}>
                                <Textarea
                                    rows={5}
                                    placeholder='Description'
                                    background = {useColorModeValue('gray.300','gray.600')}
                                    type="text"
                                    varient="filled"
                                    size="lg"
                                    mt={6}
                                    {...register("description",{
                                    required: "This is requored field",
                                    minLength:{
                                        value: 5,
                                        message:"Description must be at least 5 characters"
                                    },
                                    maxLength:{
                                        value: 200,
                                        message:"Description must be at most 200 characters"
                                    },

                                    })}
                                />
                                <FormErrorMessage>
                                    {errors.description && errors.description.message}
                                </FormErrorMessage>
                            </FormControl>
                            <Controller
                            control={control}
                            name="status"
                            render={({field}) => (
                                <FormControl mt={6} display="flex" alignItems="center">
                                    <FormLabel htmlfor="is-done">Status</FormLabel>
                                    <Switch
                                        onChange={(e) => field.onChange(e.target.checked)}
                                        isChecked={field.value}
                                        id="id-done"
                                        size="lg"
                                        name="status"
                                        isDisabled={false}
                                        isLoading={false}
                                        colorScheme='green'
                                        varient="ghost"
                                    />
                                </FormControl>
                            )}
                            />
                        </ModalBody>
                        <ModalFooter>
                            <Stack direction="row" spacing={4}>
                                <Button onClick={onClose} disabled={isSubmitting}>
                                    Close
                                </Button>
                                <Button colorScheme='green' type="submit" isLoading={isSubmitting} loadingText={
                                    editable ? "Updating": "Creating"
                                }>
                                    {editable ? "Update" : "Create"}

                                </Button>
                            </Stack>
                        </ModalFooter>
                    </ModalContent>
                    </form>

                </Modal>
            </Box>
            </>

        )
}
