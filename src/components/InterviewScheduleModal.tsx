import React, { useState } from "react";
import {
    Modal, ModalOverlay, ModalContent, ModalHeader, ModalFooter,
    ModalBody, ModalCloseButton, Button, FormControl, FormLabel,
    Input, Textarea, Select, HStack, useToast
} from "@chakra-ui/react";

const roles = ["Frontend Developer", "Backend Developer", "Fullstack Developer", "DevOps Engineer"];
const interviewTypes = ["HR", "Technical", "Managerial", "Final Round"];

const InterviewScheduleModal = ({ isOpen, onClose, onSubmit }) => {
    const toast = useToast();

    const [form, setForm] = useState({
        fullName: "",
        email: "",
        phone: "",
        role: "",
        type: "",
        date: "",
        time: "",
        duration: "",
        meetingLink: "",
        notes: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleFormSubmit = () => {
        if (!form.fullName || !form.email || !form.date || !form.time) {
            toast({ title: "Required fields missing!", status: "error" });
            return;
        }
        onSubmit(form);
        onClose();
        setForm({
            fullName: "",
            email: "",
            phone: "",
            role: "",
            type: "",
            date: "",
            time: "",
            duration: "",
            meetingLink: "",
            notes: ""
        });
        toast({ title: "Interview Scheduled ✅", status: "success" });
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <ModalOverlay />
            <ModalContent>
                <ModalHeader>Schedule Interview</ModalHeader>
                <ModalCloseButton />
                <ModalBody>

                    <FormControl mb={3}>
                        <FormLabel>Full Name</FormLabel>
                        <Input name="fullName" onChange={handleChange} />
                    </FormControl>

                    <HStack>
                        <FormControl mb={3}>
                            <FormLabel>Email</FormLabel>
                            <Input name="email" type="email" onChange={handleChange} />
                        </FormControl>
                        <FormControl mb={3}>
                            <FormLabel>Phone</FormLabel>
                            <Input name="phone" onChange={handleChange} />
                        </FormControl>
                    </HStack>

                    <HStack>
                        <FormControl mb={3}>
                            <FormLabel>Role / Position</FormLabel>
                            <Select name="role" onChange={handleChange} placeholder="Select role">
                                {roles.map((r) => <option key={r}>{r}</option>)}
                            </Select>
                        </FormControl>

                        <FormControl mb={3}>
                            <FormLabel>Interview Type</FormLabel>
                            <Select name="type" onChange={handleChange} placeholder="Select type">
                                {interviewTypes.map((t) => <option key={t}>{t}</option>)}
                            </Select>
                        </FormControl>
                    </HStack>

                    <HStack>
                        <FormControl mb={3}>
                            <FormLabel>Date</FormLabel>
                            <Input name="date" type="date" onChange={handleChange} />
                        </FormControl>
                        <FormControl mb={3}>
                            <FormLabel>Time</FormLabel>
                            <Input name="time" type="time" onChange={handleChange} />
                        </FormControl>
                    </HStack>

                    <FormControl mb={3}>
                        <FormLabel>Duration (mins)</FormLabel>
                        <Input name="duration" onChange={handleChange} placeholder="e.g. 60" />
                    </FormControl>

                    <FormControl mb={3}>
                        <FormLabel>Meeting Link</FormLabel>
                        <Input name="meetingLink" onChange={handleChange} placeholder="Optional" />
                    </FormControl>

                    <FormControl mb={3}>
                        <FormLabel>Notes</FormLabel>
                        <Textarea name="notes" onChange={handleChange} />
                    </FormControl>
                </ModalBody>

                <ModalFooter>
                    <Button colorScheme="teal" onClick={handleFormSubmit}>
                        Schedule
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
};

export default InterviewScheduleModal;
