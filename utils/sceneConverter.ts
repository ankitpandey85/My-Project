import { SceneData } from '../data/sceneData';
import { CanvasObject } from '../components/scenes/Scene_Canvas';

// A utility to convert standard SceneData into an array of CanvasObjects
// This version is enhanced to provide a more accurate WYSIWYG representation.

const getVerticalLayout = (
    elements: { content: string, type: 'title' | 'subtitle' | 'paragraph' }[],
    options: { titleHeight: number; subtitleHeight: number; paragraphHeight: number; gap: number },
    availableHeight: number,
    startY: number,
    alignTop: boolean
) => {
    const layout = [];
    const totalContentHeight = elements.reduce((sum, el) => {
        let h = 0;
        if (el.type === 'title') h = options.titleHeight;
        else if (el.type === 'subtitle') h = options.subtitleHeight;
        else h = options.paragraphHeight;
        return sum + h;
    }, 0) + (Math.max(0, elements.length - 1) * options.gap);

    // If alignTop is true, start near the top. Otherwise, center vertically.
    let currentY = alignTop ? startY + 15 : startY + (availableHeight - totalContentHeight) / 2;
    if (currentY < 10) currentY = 10;


    for (const el of elements) {
        let h = 0;
        if (el.type === 'title') h = options.titleHeight;
        else if (el.type === 'subtitle') h = options.subtitleHeight;
        else h = options.paragraphHeight;
        layout.push({ ...el, y: currentY, height: h });
        currentY += h + options.gap;
    }
    return layout;
};

// A list of components known to have a two-column layout with content on the left and a visual on the right.
const twoColumnComponents = [
    'Scene_DeviceMockup', 'SceneFormMockup',
    'Scene_ProductScreenshot', 'SceneInboxMockup',
    'Scene_ChatConversation', 'SceneAIChatbot',
    'Scene_WorkflowDiagram', 'SceneFlowBuilderMockup',
    'Scene_Timeline', 'SceneDripCampaigns',
    'SceneDocumentManagement',
    'Scene_BuilderInterface', 'SceneFormBuilder',
    'SceneScheduling',
    'Scene_FeatureShowcase', 'SceneFeatureList',
    'Scene_Diagram', 'SceneEngine',
    'Scene_DataFlowDiagram', 'SceneSheet2System',
    'Scene_ContactCard',
    'Scene_Steps',
    'Scene_Chart',
    'Scene_TwoColumnLayout', 'SceneColumns'
];


export function convertSceneToCanvas(scene: SceneData): CanvasObject[] {
    const objects: CanvasObject[] = [];
    const isDark = scene.theme === 'dark';
    const textColor = isDark ? '#FFFFFF' : '#111827';
    const subtextColor = isDark ? '#9ca3af' : '#4B5563';
    let textX = 10, textWidth = 80, textAlign: CanvasObject['textAlign'] = 'center';
    let availableTextHeight = 100, textStartY = 0;

    const mediaLayout = scene.mediaLayout || 'none';
    const isKnownTwoCol = twoColumnComponents.includes(scene.component);
    const mediaIsOnRight = mediaLayout === 'split-right' || (isKnownTwoCol && scene.mediaPosition !== 'left');
    const mediaIsOnLeft = mediaLayout === 'split-left' || (isKnownTwoCol && scene.mediaPosition === 'left');
    const isSplitLayout = (scene.media && scene.media.src && (mediaIsOnLeft || mediaIsOnRight)) || isKnownTwoCol;


    // --- 1. MEDIA & LAYOUT HANDLING ---
    if (scene.media && scene.media.src) {
        const mediaType = scene.media.type || (scene.media.src.toLowerCase().match(/\.(mp4|webm|mov)$/) ? 'video' : 'image');
        const mediaObject: Partial<CanvasObject> = { id: `media-${scene.id}`, type: mediaType, src: scene.media.src, zIndex: 1 };
        
        if (mediaLayout === 'background') {
            objects.push({ ...mediaObject, x:0, y:0, width:100, height:100 } as CanvasObject);
            objects.push({ id: `overlay`, type: 'shape', shape: 'rect', x: 0, y: 0, width: 100, height: 100, zIndex: 2, backgroundColor: 'rgba(0,0,0,0.4)' });
        } else if (mediaIsOnLeft) {
            objects.push({ ...mediaObject, x: 0, y: 0, width: 50, height: 100 } as CanvasObject);
            textX = 55; textWidth = 40; textAlign = 'left';
        } else if (mediaIsOnRight) {
            objects.push({ ...mediaObject, x: 50, y: 0, width: 50, height: 100 } as CanvasObject);
            textX = 5; textWidth = 40; textAlign = 'left';
        } else if (scene.component.includes('Hero') || scene.component.includes('Intro')) {
            if (scene.layout === 'split') {
                 objects.push({ ...mediaObject, x: 55, y: 20, width: 40, height: 60, borderRadius: '1rem' } as CanvasObject);
                 textX = 5; textWidth = 45; textAlign = 'left';
            } else {
                 objects.push({ ...mediaObject, x: 10, y: 20, width: 80, height: 60, borderRadius: '1rem' } as CanvasObject);
                 if(!scene.title && !scene.subtitle) return objects;
            }
        }
    } else if (isKnownTwoCol) {
        // Handle two-column components that DON'T have a generic media property.
        // Assume text is on the left, visual is on the right by default.
        textX = 5; textWidth = 45; textAlign = 'left';
        
        // Add a placeholder visual to represent the hard-coded component
        objects.push({
            id: 'visual-placeholder',
            type: 'shape',
            shape: 'rect',
            x: 55,
            y: 20,
            width: 40,
            height: 60,
            zIndex: 1,
            backgroundColor: 'rgba(200, 200, 220, 0.3)',
            borderRadius: '1rem'
        });
    }

    // --- 2. TEXT & CONTENT HANDLING ---
    const elementsToLayout: { content: string, type: 'title' | 'subtitle' | 'paragraph' }[] = [];
    if (scene.title) elementsToLayout.push({ content: scene.title, type: 'title' });
    if (scene.subtitle) elementsToLayout.push({ content: scene.subtitle, type: 'paragraph' });
    if (scene.secondarySubtitle) elementsToLayout.push({ content: scene.secondarySubtitle, type: 'paragraph' });
    
    // For list-based scenes
    if (scene.bullets) {
        const bulletContent = scene.bullets.map(b => `• ${b.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}`).join('<br/>');
        elementsToLayout.push({ content: bulletContent, type: 'paragraph' });
    }

    const verticalLayout = getVerticalLayout(elementsToLayout, { titleHeight: 18, subtitleHeight: 12, paragraphHeight: 15, gap: 4 }, availableTextHeight, textStartY, isSplitLayout);

    verticalLayout.forEach((el, index) => {
        const commonProps: Partial<CanvasObject> = { x: textX, width: textWidth, zIndex: 10, textAlign };
        switch (el.type) {
            case 'title':
                objects.push({
                    id: `title-${Date.now()}`, type: 'text', content: `<h1>${el.content}</h1>`, ...commonProps,
                    y: el.y, height: el.height, fontSize: 3.5, fontWeight: '900', color: textColor
                } as CanvasObject);
                break;
            case 'subtitle':
            case 'paragraph':
                 objects.push({
                    id: `${el.type}-${index}-${Date.now()}`, type: 'text', content: `<p>${el.content}</p>`, ...commonProps,
                    y: el.y, height: el.height, fontSize: 1.5, color: subtextColor
                } as CanvasObject);
                break;
        }
    });

    // --- 3. Fallback ---
    if (objects.filter(o => o.type === 'text').length === 0 && scene.title) {
        objects.push({ id: 'default-title', type: 'text', content: `<h1>${scene.title}</h1>`, x: 10, y: 40, width: 80, height: 20, zIndex: 10, fontSize: 3.5, fontWeight: '900', textAlign: 'center', color: textColor });
    } else if (objects.filter(o => o.type === 'text').length === 0 && !scene.title) {
         objects.push({ id: 'fallback-text', type: 'text', content: 'Scene content could not be rendered. Start adding elements.', x: 10, y: 40, width: 80, height: 20, zIndex: 10, fontSize: 1.5, fontWeight: '400', textAlign: 'center', color: subtextColor });
    }

    return objects;
}