"use client";

import React from "react";
import {
	LeadCaptureSubmitData,
	LeadCaptureWithNameSubmitData,
} from "@/app/components/form/lead-capture-form";
import HeroSection from "./hero-section";
import Biography from "./biography";
import Footer from "./footer";

interface ContainerProps {
	titleRedLine: React.ReactNode | null,
	redLine: React.ReactNode | null,
	formName: string,
	onSubmit: (data: LeadCaptureWithNameSubmitData) => void | Promise<void>;
	submitError?: string | null;
}

export default function ContainerTeste({
	titleRedLine,
	redLine,
	formName,
	onSubmit,
	submitError
}: ContainerProps) {
	return (
		<>
			<HeroSection
				titleRedLine={titleRedLine}
				redLine={redLine}
				formName={formName}
				onSubmit={onSubmit}
				submitError={submitError}
			/>
			<Biography />
			<Footer />
		</>
	);
}
