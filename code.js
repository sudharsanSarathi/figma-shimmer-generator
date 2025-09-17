"use strict";
/// <reference types="@figma/plugin-typings" />
// Shimmer Generator Plugin
// Creates shimmer loading effects for selected frames
// Show the UI
figma.showUI(__html__, { width: 360, height: 500 });
// Handle messages from the UI
figma.ui.onmessage = (msg) => {
    if (msg.type === 'apply-shimmer') {
        // Check if a frame is selected
        if (figma.currentPage.selection.length === 0) {
            figma.notify("Please select a frame to apply shimmer to", { error: true });
            return;
        }
        const selectedNode = figma.currentPage.selection[0];
        // Check if the selected node is a frame
        if (selectedNode.type !== "FRAME") {
            figma.notify("Please select a frame to apply shimmer to", { error: true });
            return;
        }
        const originalFrame = selectedNode;
        // Convert hex color to RGB
        const hexToRgb = (hex) => {
            const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
            return result ? {
                r: parseInt(result[1], 16) / 255,
                g: parseInt(result[2], 16) / 255,
                b: parseInt(result[3], 16) / 255
            } : { r: 0.9, g: 0.9, b: 0.9 };
        };
        const baseColor = hexToRgb(msg.color);
        // Create a new shimmer frame next to the original
        const shimmerFrame = figma.createFrame();
        shimmerFrame.name = `Shimmer - ${originalFrame.name}`;
        shimmerFrame.x = originalFrame.x + originalFrame.width + 50; // Position next to original
        shimmerFrame.y = originalFrame.y;
        shimmerFrame.resize(originalFrame.width, originalFrame.height);
        // Copy frame properties
        shimmerFrame.fills = originalFrame.fills;
        shimmerFrame.strokes = originalFrame.strokes;
        shimmerFrame.strokeWeight = originalFrame.strokeWeight;
        shimmerFrame.cornerRadius = msg.radius;
        shimmerFrame.paddingLeft = originalFrame.paddingLeft;
        shimmerFrame.paddingRight = originalFrame.paddingRight;
        shimmerFrame.paddingTop = originalFrame.paddingTop;
        shimmerFrame.paddingBottom = originalFrame.paddingBottom;
        shimmerFrame.layoutMode = originalFrame.layoutMode;
        shimmerFrame.primaryAxisSizingMode = originalFrame.primaryAxisSizingMode;
        shimmerFrame.counterAxisSizingMode = originalFrame.counterAxisSizingMode;
        shimmerFrame.primaryAxisAlignItems = originalFrame.primaryAxisAlignItems;
        shimmerFrame.counterAxisAlignItems = originalFrame.counterAxisAlignItems;
        shimmerFrame.itemSpacing = originalFrame.itemSpacing;
        // Add to current page
        figma.currentPage.appendChild(shimmerFrame);
        // Create shimmer effects for individual end layers
        createShimmerForLayers(originalFrame, shimmerFrame, msg.radius, baseColor);
        // Select the new shimmer frame
        figma.currentPage.selection = [shimmerFrame];
        figma.viewport.scrollAndZoomIntoView([shimmerFrame]);
        figma.notify(`Shimmer frame created with ${msg.radius}px radius and ${msg.color} color`);
    }
};
// Function to check if a layer should be processed
function shouldProcessLayer(node) {
    return !node.visible || node.locked ? false : true;
}
// Function to create shimmer rectangle for individual layers
function createShimmerRectangle(node, radius, baseColor) {
    const rect = figma.createRectangle();
    rect.name = `${node.name} (shimmer)`;
    rect.x = node.x;
    rect.y = node.y;
    rect.resize(node.width, node.height);
    rect.cornerRadius = radius;
    // Create shimmer gradient with the selected color
    const shimmerGradient = {
        type: "GRADIENT_LINEAR",
        gradientTransform: [
            [1, 0, 0],
            [0, 1, 0]
        ],
        gradientStops: [
            {
                position: 0,
                color: Object.assign(Object.assign({}, baseColor), { a: 0.4 })
            },
            {
                position: 0.5,
                color: Object.assign(Object.assign({}, baseColor), { a: 0.8 })
            },
            {
                position: 1,
                color: Object.assign(Object.assign({}, baseColor), { a: 0.4 })
            }
        ]
    };
    rect.fills = [shimmerGradient];
    return rect;
}
// Function to recursively process layers and create shimmer effects for end layers only
function createShimmerForLayers(originalNode, parent, radius, baseColor) {
    if (!shouldProcessLayer(originalNode)) {
        return;
    }
    if (originalNode.type === "FRAME" || originalNode.type === "GROUP") {
        // Create a new frame or group for the shimmer
        let shimmerContainer;
        if (originalNode.type === "FRAME") {
            const frame = originalNode;
            shimmerContainer = figma.createFrame();
            shimmerContainer.name = `${frame.name} (shimmer)`;
            shimmerContainer.resize(frame.width, frame.height);
            shimmerContainer.layoutMode = frame.layoutMode;
            shimmerContainer.primaryAxisSizingMode = frame.primaryAxisSizingMode;
            shimmerContainer.counterAxisSizingMode = frame.counterAxisSizingMode;
            shimmerContainer.primaryAxisAlignItems = frame.primaryAxisAlignItems;
            shimmerContainer.counterAxisAlignItems = frame.counterAxisAlignItems;
            shimmerContainer.itemSpacing = frame.itemSpacing;
            shimmerContainer.paddingLeft = frame.paddingLeft;
            shimmerContainer.paddingRight = frame.paddingRight;
            shimmerContainer.paddingTop = frame.paddingTop;
            shimmerContainer.paddingBottom = frame.paddingBottom;
            shimmerContainer.cornerRadius = radius;
        }
        else {
            // For groups, create a frame
            shimmerContainer = figma.createFrame();
            shimmerContainer.name = `${originalNode.name} (shimmer)`;
            shimmerContainer.resize(originalNode.width, originalNode.height);
            shimmerContainer.cornerRadius = radius;
        }
        shimmerContainer.x = originalNode.x;
        shimmerContainer.y = originalNode.y;
        parent.appendChild(shimmerContainer);
        // Process children
        if ('children' in originalNode) {
            for (const child of originalNode.children) {
                createShimmerForLayers(child, shimmerContainer, radius, baseColor);
            }
        }
    }
    else {
        // Create shimmer rectangle for end layers (text, shapes, etc.)
        const shimmerRect = createShimmerRectangle(originalNode, radius, baseColor);
        parent.appendChild(shimmerRect);
    }
}
