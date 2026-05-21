import * as vscode from "vscode";
import { generateTheory, generateConclusion, generateViva } from "./generators";
import axios from "axios";
import { GEMINI_API_KEY, GEMINI_MODEL } from "./config";

export function activate(context: vscode.ExtensionContext) {
	const genCmd = vscode.commands.registerCommand(
		"genpractical.docx",
		async () => {
			const subject = await vscode.window.showInputBox({ prompt: "Subject" });
			if (!subject) return;

			const experimentNo = await vscode.window.showInputBox({ prompt: "Experiment No." });
			if (!experimentNo) return;

			const aim = await vscode.window.showInputBox({ prompt: "Aim/Topic" });
			if (!aim) return;

			const codeMode = await vscode.window.showQuickPick(
				["Use selected code", "Use full file", "Manual input"],
				{placeHolder: "Select code input source"}
			);
			if (!codeMode) return;

			if (codeMode==="Manual input") {
				const code = (await vscode.window.showInputBox({
				prompt: "Code (short) - later we can auto-pick from current file",
				ignoreFocusOut: true
			})) ?? "";
			}

			const editor = vscode.window.activeTextEditor;

			let code = "";
			if(editor) {
				const sel = editor.selection;
				if (!sel.isEmpty) {
					code = editor.document.getText(sel);
				} else {
					code = editor.document.getText();
				}
			}


			const outputText = (await vscode.window.showInputBox({
				prompt: "Output (text)",
				ignoreFocusOut: true
			})) ?? "";

			const theoryMode = await vscode.window.showQuickPick(
				["Manual", "AI (Gemini)", "Skip"],
				{ placeHolder: "Select theory mode" }
			);
			if (!theoryMode) return;

			let theory = "";
			if (theoryMode === "Manual") {
				theory = (await vscode.window.showInputBox({ prompt: "Theory (optional)" })) ?? "";
			} else if (theoryMode === "AI (Gemini)") {
				theory = await vscode.window.withProgress(
					{ location: vscode.ProgressLocation.Notification, title: "Generating theory (Gemini)..." },
					() => generateTheory({ subject, aim, code })
				);
			}

			const conclusionMode = await vscode.window.showQuickPick(
				["Manual", "AI (Gemini)", "Skip"],
				{ placeHolder: "Select Conclusion mode" }
			);
			if (!conclusionMode) return;

			let conclusion = "";
			if (conclusionMode === "Manual") {
				conclusion = (await vscode.window.showInputBox({ prompt: "Conclusion (optional)" })) ?? "";
			} else if (conclusionMode === "AI (Gemini)") {
				conclusion = await vscode.window.withProgress(
					{ location: vscode.ProgressLocation.Notification, title: "Generating conclusion (Gemini)..." },
					() => generateConclusion({ subject, aim, code, outputText })
				);
			}

			const viva = await vscode.window.withProgress(
				{ location: vscode.ProgressLocation.Notification, title: "Generating viva (Gemini)..." },
				() => generateViva({ subject, aim, code })
			);
			//use withProgress to show user that some work is going on in bg and UI is not froze (loader show krta h)
			//Notification ya bottom right card

			// Abhi sirf test output dikhate hain:
			const preview = [
				`Experiment No: ${experimentNo}`,
				`Subject: ${subject}`,
				`Aim: ${aim}`,
				``,
				`THEORY:\n${theory || "—"}`,
				``,
				`CONCLUSION:\n${conclusion || "—"}`,
				``,
				`VIVA:\n- ${viva.join("\n- ")}`
			].join("\n");

			const doc = await vscode.workspace.openTextDocument({ content: preview, language: "markdown" }); //language: markdown. why?
			await vscode.window.showTextDocument(doc, { preview: false });
			//showTextDocument vs openTextDocument

			// Next step: isi data se DOCX generate + save
		}
	);

	context.subscriptions.push(genCmd);
}

export function deactivate() { }
// Subject input (FIX: added await)
// const subject = await vscode.window.showInputBox({
// 	title: "Enter subject name",
// 	prompt: "Type subject name...",
// 	placeHolder: "eg. Data Structures, Operating Systems...",
// 	ignoreFocusOut: true,
// 	validateInput: (value) => {
// 		return value.trim() ? undefined : "Please enter a valid subject name";
// 	}
// });

// if (!subject) return;

