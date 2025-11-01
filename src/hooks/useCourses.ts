import { useEffect, useState } from "react";
import type { Course } from "../types/course";
import { coursesMock } from "../data/courses";

export const useCourses = () => {
    const [data, setData] = useState<Course[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // ✅ simulate API delay for loading UI
        const timer = setTimeout(() => {
            try {
                setData(coursesMock); // ✅ static mock data
                setLoading(false);
            } catch (err) {
                setError("Failed to load courses");
                setLoading(false);
            }
        }, 400); // delay for nice UX

        return () => clearTimeout(timer);
    }, []);

    return { data, loading, error };
};
