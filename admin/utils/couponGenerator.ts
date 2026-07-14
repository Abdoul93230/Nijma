import { Colis } from '../types';
import jsPDF from 'jspdf';
import QRCode from 'qrcode';

export const genererCouponPDF = async (colis: Colis): Promise<void> => {
  let tentative = 0;
  const maxTentatives = 3;
  
  while (tentative < maxTentatives) {
    try {
      tentative++;
      console.log(`Tentative ${tentative}/${maxTentatives} de generation du coupon PDF...`);
      
      // Generer le QR Code en premier
      const qrCodeDataURL = await QRCode.toDataURL(colis.numeroSuivi, {
        width: 120,
        margin: 1,
        errorCorrectionLevel: 'M',
        color: {
          dark: '#1E2F8A',
          light: '#FFFFFF'
        }
      });
      
      console.log('QR Code genere avec succes');

      // Creer le document PDF
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true
      });

    // Fonction utilitaire pour créer un coupon
    const creerCoupon = (doc: jsPDF, yOffset: number, titre: string) => {
      const pageWidth = doc.internal.pageSize.getWidth();
      const x = 10;
      const y = yOffset;
      const width = pageWidth - 20;

      // Border principal
      doc.setDrawColor(242, 194, 0); // Jaune NIJMA
      doc.setLineWidth(2);
      doc.rect(x, y, width, 125);

      // Header bleu
      doc.setFillColor(30, 47, 138); // Bleu NIJMA
      doc.rect(x, y, width, 25, 'F');

      // Logo et titre
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(24);
      doc.setFont('helvetica', 'bold');
      doc.text('NIJMA', x + 10, y + 12);
      
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text('La route en toute confiance', x + 10, y + 19);

      // Type de document
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text(titre, pageWidth - 70, y + 15);

      // QR Code
      doc.addImage(qrCodeDataURL, 'PNG', pageWidth - 40, y + 30, 30, 30);

      // Numero de suivi en grand
      doc.setTextColor(30, 47, 138);
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('N SUIVI', x + 10, y + 35);
      doc.setFontSize(20);
      doc.text(colis.numeroSuivi, x + 10, y + 43);

      // ID Colis
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text(`Reference: ${colis.id}`, x + 10, y + 50);

      // Informations principales
      let currentY = y + 60;
      
      // Expediteur
      doc.setFillColor(240, 248, 255);
      doc.rect(x + 5, currentY, (width - 15) / 2, 25, 'F');
      doc.setTextColor(30, 47, 138);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.text('EXPEDITEUR', x + 10, currentY + 6);
      
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(0, 0, 0);
      doc.text(colis.expediteurNom, x + 10, currentY + 12);
      doc.text(colis.expediteurTel, x + 10, currentY + 17);
      if (colis.expediteurAdresse) {
        doc.setFontSize(8);
        doc.text(colis.expediteurAdresse.substring(0, 30), x + 10, currentY + 22);
      }

      // Destinataire
      doc.setFillColor(240, 255, 240);
      doc.rect(x + 5 + (width - 15) / 2 + 5, currentY, (width - 15) / 2, 25, 'F');
      doc.setTextColor(30, 47, 138);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.text('DESTINATAIRE', x + 10 + (width - 15) / 2 + 5, currentY + 6);
      
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(0, 0, 0);
      doc.text(colis.destinataireNom, x + 10 + (width - 15) / 2 + 5, currentY + 12);
      doc.text(colis.destinataireTel, x + 10 + (width - 15) / 2 + 5, currentY + 17);
      if (colis.destinataireAdresse) {
        doc.setFontSize(8);
        doc.text(colis.destinataireAdresse.substring(0, 30), x + 10 + (width - 15) / 2 + 5, currentY + 22);
      }

      // Détails du colis
      currentY += 30;
      
      const colWidth = (width - 20) / 4;
      
      // Trajet
      doc.setFillColor(255, 250, 240);
      doc.rect(x + 5, currentY, colWidth, 15, 'F');
      doc.setFontSize(8);
      doc.setTextColor(100, 100, 100);
      doc.text('TRAJET', x + 8, currentY + 5);
      doc.setFontSize(9);
      doc.setTextColor(0, 0, 0);
      doc.setFont('helvetica', 'bold');
      doc.text(colis.villeDepart, x + 8, currentY + 10);
      doc.text('-> ' + colis.villeDestination, x + 8, currentY + 14);

      // Poids
      doc.setFillColor(255, 250, 240);
      doc.rect(x + 10 + colWidth, currentY, colWidth, 15, 'F');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(100, 100, 100);
      doc.text('POIDS', x + 13 + colWidth, currentY + 5);
      doc.setFontSize(11);
      doc.setTextColor(0, 0, 0);
      doc.setFont('helvetica', 'bold');
      doc.text(`${colis.poids} kg`, x + 13 + colWidth, currentY + 11);

      // Type
      doc.setFillColor(255, 250, 240);
      doc.rect(x + 15 + colWidth * 2, currentY, colWidth, 15, 'F');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(100, 100, 100);
      doc.text('TYPE', x + 18 + colWidth * 2, currentY + 5);
      doc.setFontSize(9);
      doc.setTextColor(0, 0, 0);
      doc.setFont('helvetica', 'bold');
      doc.text(colis.typeColisage, x + 18 + colWidth * 2, currentY + 11);

      // Tarif
      doc.setFillColor(242, 194, 0); // Jaune NIJMA
      doc.rect(x + 20 + colWidth * 3, currentY, colWidth, 15, 'F');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(30, 47, 138);
      doc.text('TARIF', x + 23 + colWidth * 3, currentY + 5);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text(`${colis.tarif.toLocaleString()} F`, x + 23 + colWidth * 3, currentY + 11);

      // Description et infos supplémentaires
      currentY += 20;
      
      doc.setFontSize(8);
      doc.setTextColor(100, 100, 100);
      doc.setFont('helvetica', 'normal');
      doc.text('CONTENU:', x + 10, currentY);
      doc.setFontSize(9);
      doc.setTextColor(0, 0, 0);
      const maxLength = 80;
      const description = colis.description.length > maxLength 
        ? colis.description.substring(0, maxLength) + '...' 
        : colis.description;
      doc.text(description, x + 30, currentY);

      currentY += 5;
      
      if (colis.valeurDeclaree) {
        doc.setFontSize(8);
        doc.setTextColor(100, 100, 100);
        doc.text('VALEUR DECLAREE:', x + 10, currentY);
        doc.setTextColor(0, 0, 0);
        doc.text(`${colis.valeurDeclaree.toLocaleString()} FCFA`, x + 45, currentY);
        currentY += 5;
      }

      if (colis.remarques) {
        doc.setFontSize(8);
        doc.setTextColor(100, 100, 100);
        doc.text('REMARQUES:', x + 10, currentY);
        doc.setTextColor(0, 0, 0);
        doc.text(colis.remarques.substring(0, 60), x + 35, currentY);
        currentY += 5;
      }

      // Date et signature
      currentY += 3;
      doc.setDrawColor(200, 200, 200);
      doc.line(x + 5, currentY, pageWidth - 15, currentY);
      currentY += 5;
      
      doc.setFontSize(8);
      doc.setTextColor(100, 100, 100);
      doc.text(`Date envoi: ${new Date(colis.dateEnvoi).toLocaleDateString('fr-FR')}`, x + 10, currentY);
      
      doc.text('Signature Agent:', pageWidth - 60, currentY);
      doc.line(pageWidth - 40, currentY + 2, pageWidth - 15, currentY + 2);

      // Conditions en bas
      currentY += 6;
      doc.setFontSize(6);
      doc.setTextColor(150, 150, 150);
      doc.text('Conditions: Le colis doit etre retire dans un delai de 7 jours. NIJMA decline toute responsabilite', x + 10, currentY);
      doc.text('en cas de non-declaration de valeur. Conservation gratuite: 3j. Frais stockage: 500 FCFA/j apres 3j.', x + 10, currentY + 3);
    };

    // Page 1: Coupon a apposer sur le colis
    const pageWidth = doc.internal.pageSize.getWidth();
    doc.setFontSize(10);
    doc.setTextColor(150, 150, 150);
    const texte1 = '[ ] Decouper selon les pointilles';
    const largeurTexte1 = doc.getTextWidth(texte1);
    doc.text(texte1, (pageWidth - largeurTexte1) / 2, 8);
    
    creerCoupon(doc, 15, 'ETIQUETTE COLIS');

    // Ligne de decoupe
    doc.setDrawColor(150, 150, 150);
    doc.setLineWidth(0.2);
    // Simule une ligne en pointilles avec des petites lignes
    for (let i = 10; i < 200; i += 4) {
      doc.line(i, 150, i + 2, 150);
    }
    
    // Page 1: Recu pour l'expediteur
    const texte2 = '[ ] Decouper selon les pointilles';
    const largeurTexte2 = doc.getTextWidth(texte2);
    doc.text(texte2, (pageWidth - largeurTexte2) / 2, 158);
    creerCoupon(doc, 165, 'RECU EXPEDITEUR');

    // Informations de contact en bas de page
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    const pageHeight = doc.internal.pageSize.getHeight();
    const texte3 = 'NIJMA - Transport Interurbain Niger';
    const largeurTexte3 = doc.getTextWidth(texte3);
    doc.text(texte3, (pageWidth - largeurTexte3) / 2, pageHeight - 10);
    
    const texte4 = 'Tel: +227 20 00 00 00 | Email: contact@nijma.ne | www.nijma.ne';
    const largeurTexte4 = doc.getTextWidth(texte4);
    doc.text(texte4, (pageWidth - largeurTexte4) / 2, pageHeight - 6);

    // Sauvegarder le PDF
    console.log('Sauvegarde du PDF...');
    doc.save(`Coupon_${colis.numeroSuivi}.pdf`);
    
    // Petit delai pour s'assurer que le telechargement est lance
    await new Promise(resolve => setTimeout(resolve, 500));
    
    console.log('Coupon PDF genere avec succes');  
    return;
    
  } catch (error) {
    console.error(`Erreur lors de la tentative ${tentative}:`, error);
    
    if (tentative >= maxTentatives) {
      alert('Erreur lors de la generation du coupon apres plusieurs tentatives. Veuillez verifier votre connexion et reessayer.');
      throw error;
    }
    
    // Attendre un peu avant de reessayer
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
}

// Si on arrive ici, toutes les tentatives ont echoue
throw new Error('Impossible de generer le coupon PDF apres plusieurs tentatives');
};
