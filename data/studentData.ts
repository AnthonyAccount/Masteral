import { Student, StudentStatus } from '../types';
import { curriculumData } from './curriculumData';

const nameHelper = (nameStr: string) => {
    const parts = nameStr.split(',').map(p => p.trim());
    if (parts.length < 2) {
        const spaceParts = nameStr.split(' ');
        if (spaceParts.length > 1 && spaceParts[0].endsWith(',')) {
             const lastName = spaceParts[0].slice(0, -1);
             const firstName = spaceParts.slice(1).join(' ');
             const formattedFirstName = firstName.split(' ').map(n => n.charAt(0).toUpperCase() + n.slice(1).toLowerCase()).join(' ');
             const formattedLastName = lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase();
             return `${formattedFirstName} ${formattedLastName}`;
        }
        return nameStr.split(' ').map(n => n.charAt(0).toUpperCase() + n.slice(1).toLowerCase()).join(' ');
    };
    const lastName = parts[0].charAt(0).toUpperCase() + parts[0].slice(1).toLowerCase();
    const firstMiddle = parts[1].split(' ').map(n => n.charAt(0).toUpperCase() + n.slice(1).toLowerCase()).join(' ');
    return `${firstMiddle} ${lastName}`;
}

const initialStudentData: Student[] = [
  // 1st Year BSIT Section 101 -> sectionId: 1
  { id: 1, studentIdNo: '2000446911', name: nameHelper('AGUSTIN,WILFRED IKE JU'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 2, studentIdNo: '2000459201', name: nameHelper('ALCANO,JASMEN JADE CORCORO'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 3, studentIdNo: '2000472139', name: nameHelper('CAMPOREDONDO,ZERK CLYDE SY'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 4, studentIdNo: '2000470535', name: nameHelper('CASTRO,BRYLLE ANDREI BALAGAT'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 5, studentIdNo: '2000348633', name: nameHelper('CATAHUM,JAMES CARTER BONGGUYAN'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 6, studentIdNo: '2000368396', name: nameHelper('CEBRIAN,JHON CARL'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 7, studentIdNo: '2000462345', name: nameHelper('DAYAG,JOVEN MARK LARGOSA'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 8, studentIdNo: '2000452538', name: nameHelper('GALAURA,LENARD JADE BLANCO'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 9, studentIdNo: '2000466768', name: nameHelper('LAOJARE,KENLHOYD DEBALOS'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 10, studentIdNo: '2000458582', name: nameHelper('LAURENTE,RAYMOND DAVID TE'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 11, studentIdNo: '2000449545', name: nameHelper('LIGAYA,ERIC BUSANO'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 12, studentIdNo: '2000446804', name: nameHelper('MADAGMIT,FAUSTINO DELIMA'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 13, studentIdNo: '2000467186', name: nameHelper('MAGDADARO,RONEN UZZIEL LABESORES'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 14, studentIdNo: '2000467920', name: nameHelper('MANACIO,KYZL ESPARCIA'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 15, studentIdNo: '2000466563', name: nameHelper('NECESARIO,NOEL BEDUA'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 16, studentIdNo: '2000470528', name: nameHelper('NUYLES,NOEL SHIN SACEDOR'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 17, studentIdNo: '2000460902', name: nameHelper('ORO,JULIUS EXCEL YPANTO'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 18, studentIdNo: '2000437240', name: nameHelper('RELANO,ARIAN JOMARI BERNALES'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 19, studentIdNo: '2000459930', name: nameHelper('REMO,KATHRINA JUABAN'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 20, studentIdNo: '2000447792', name: nameHelper('SERRANO,EDCEL MAC RODILLA'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 21, studentIdNo: '2000448886', name: nameHelper('SULARTA,MARLOUIE TANO'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 22, studentIdNo: '2000454774', name: nameHelper('SUMALINOG,JAY CANOY'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 23, studentIdNo: '2000345769', name: nameHelper('TAJO,RENZO DAVID MONTECINO'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 24, studentIdNo: '2000469343', name: nameHelper('TALLEDO,JOSHUA BRYAN PATAYAN'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  { id: 25, studentIdNo: '2000468809', name: nameHelper('TANDO,AMEER JAD TANGHAL'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 1 },
  
  // 1st Year BSIT Section 102 -> sectionId: 2
  { id: 26, studentIdNo: '2000465538', name: nameHelper('ALBA,LIEJ LLAMAS'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 27, studentIdNo: '2000469655', name: nameHelper('BAYATO,ANAVEL VILLASENCIO'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 28, studentIdNo: '2000450234', name: nameHelper('BELEC,RUDY JOHN JALA'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 29, studentIdNo: '2000472424', name: nameHelper('BUCOG,EDRIANNE JAMES ESPINOSA'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 30, studentIdNo: '2000472509', name: nameHelper('CASTRO,ANDREI BRYANT BALAGAT'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 31, studentIdNo: '2000471949', name: nameHelper('DARANTINAO,NASH HUGO'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 32, studentIdNo: '2000337450', name: nameHelper('FERNANDEZ,JONAS CAÑADA'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 33, studentIdNo: '2000471800', name: nameHelper('JAMILLARIN,LIEURD ZECHARIAH CADIZ'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 34, studentIdNo: '2000471819', name: nameHelper('PIE,JAMES PATRICT GRIENGO'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 35, studentIdNo: '2000473312', name: nameHelper('UY,FRANCIS FELIX OPERIANO'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },
  { id: 36, studentIdNo: '2000475812', name: nameHelper('GUTIERREZ,ANGELO MENDOZA'), courseId: 'BSIT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 2 },

  // 1st Year BSCS Section 101 -> sectionId: 3
  { id: 37, studentIdNo: '2000444086', name: nameHelper('SIRILAN,CRYSTAL AMOR BALIOS'), courseId: 'BSCS', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 3 },
  { id: 38, studentIdNo: '2000459602', name: nameHelper('MIRAL,JOHN CARLO MAGUSARA'), courseId: 'BSCS', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 3 },
  { id: 39, studentIdNo: '2000465413', name: nameHelper('CAGAS,CYROE ZUÑIGA'), courseId: 'BSCS', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 3 },
  
  // 1st Year ACT Section 101 -> sectionId: 5
  { id: 40, studentIdNo: '2000459147', name: nameHelper('PERSIGAS,KATHLYN MIEZL BOCO'), courseId: 'ACT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 5 },
  { id: 41, studentIdNo: '2000466528', name: nameHelper('TONGCAYADAN,MARY ROSE TEVES'), courseId: 'ACT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 5 },
  { id: 42, studentIdNo: '2000400714', name: nameHelper('ONDEZ,TRASHA ANNE GUTIERREZ'), courseId: 'ACT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 5 },
  { id: 43, studentIdNo: '2000459541', name: nameHelper('PAMLIAN,ACMAD MACATIPON'), courseId: 'ACT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 5 },
  { id: 44, studentIdNo: '2000449708', name: nameHelper('ALABA,JOSHUA FLORES'), courseId: 'ACT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 5 },

  // 2nd Year BSIT Section 201 -> sectionId: 4
  { id: 45, studentIdNo: '2000248181', name: nameHelper('BALDECAÑAS,LARR ANTOINE DALANGIN'), courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 46, studentIdNo: '2000389793', name: nameHelper('BAREBE,JAN MARCO BALAZUELA'), courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 47, studentIdNo: '2000402201', name: nameHelper('BARRIOS,IVAN MAE DELLOSA'), courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 48, studentIdNo: '2000414527', name: nameHelper('BATIANCILA,FRANZ ENDRINA'), courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 49, studentIdNo: '2000390748', name: nameHelper('BOHOL,JAMES MATTHEW MONTERDE'), courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 50, studentIdNo: '2000401282', name: nameHelper('CABRERA,BENJAMIN II SAYUD'), courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 51, studentIdNo: '2000414236', name: nameHelper('CADAVEZ,RAISEN VERSOZA'), courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 52, studentIdNo: '2000412695', name: nameHelper('CASIA,CHRISTIAN BRYLE NAVARRO'), courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 53, studentIdNo: '2000401331', name: nameHelper('CASINGINAN,JESSA MAE CANOY'), courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 54, studentIdNo: '2000411164', name: nameHelper('CUESTA,CHRISTIAN BANTILING'), courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 55, studentIdNo: '2000393155', name: nameHelper('DASILLO,JERALD ARBUSO'), courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 56, studentIdNo: '2000413920', name: nameHelper('DIMACALI,JAMES KURT CALUNSAG'), courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 57, studentIdNo: '2000403746', name: nameHelper('DULLANO,ZEDRICK AMUAN'), courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 58, studentIdNo: '2000420069', name: nameHelper('DUMAPIAS,ROBRACE LADURA'), courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 59, studentIdNo: '2000411626', name: nameHelper('ERMAC,YANCE OLIVER MARGATE'), courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 60, studentIdNo: '2000406635', name: nameHelper('GAMALE,VINCE CLARK DUBRIA'), courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 61, studentIdNo: '2000419990', name: nameHelper('GAÑA,JAMES MICHAEL ANGALAN'), courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: {}, enrolledSubjects: [], isActive: true, enrollmentDetails: null, sectionId: 4 },
  { id: 101, studentIdNo: '2020-00101', name: 'Althea Garcia', courseId: 'BSIT', yearLevel: 4, status: StudentStatus.Graduated, grades: {}, enrolledSubjects: [], isActive: false, enrollmentDetails: null, graduationDetails: { schoolYear: '2023-2024', semester: 'Second Semester' } },
  { id: 102, studentIdNo: '2020-00102', name: 'Brandon Lee', courseId: 'BSCS', yearLevel: 4, status: StudentStatus.Graduated, grades: {}, enrolledSubjects: [], isActive: false, enrollmentDetails: null, graduationDetails: { schoolYear: '2023-2024', semester: 'Second Semester' } },
  { id: 103, studentIdNo: '2022-00103', name: 'Catherine Dizon', courseId: 'ACT', yearLevel: 2, status: StudentStatus.Graduated, grades: {}, enrolledSubjects: [], isActive: false, enrollmentDetails: null, graduationDetails: { schoolYear: '2024-2025', semester: 'First Semester' } },
  { id: 104, studentIdNo: '2019-00104', name: 'David Santos', courseId: 'BSIT', yearLevel: 4, status: StudentStatus.Graduated, grades: {}, enrolledSubjects: [], isActive: false, enrollmentDetails: null, graduationDetails: { schoolYear: '2022-2023', semester: 'Summer' } },
  { id: 105, studentIdNo: '2020-00105', name: 'Elaine Gomez', courseId: 'BSCpE', yearLevel: 4, status: StudentStatus.Graduated, grades: {}, enrolledSubjects: [], isActive: false, enrollmentDetails: null, graduationDetails: { schoolYear: '2023-2024', semester: 'First Semester' } },
  
  // Sample Returnee Students from past years
  { id: 106, studentIdNo: '2018-00106', name: 'Frank Miller', courseId: 'BSIT', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: { 'CITE1004': 2.0, 'CITE1003': 1.5, 'GEDC1002': 2.5, 'CITE1006': 3.0, 'COSC1002': 2.75 }, enrolledSubjects: [], isActive: false, enrollmentDetails: { schoolYear: '2018-2019', semester: 'Second Semester' }, sectionId: null },
  { id: 107, studentIdNo: '2019-00107', name: 'Grace Hopper', courseId: 'BSCS', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: { 'CS110': 1.0, 'CS111': 1.25, 'MATH110': 2.0 }, enrolledSubjects: [], isActive: false, enrollmentDetails: { schoolYear: '2019-2020', semester: 'First Semester' }, sectionId: null },
  { id: 108, studentIdNo: '2020-00108', name: 'Ivy Chen', courseId: 'BSHM', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: { 'CTHC1003': 1.5, 'CTHC1004': 2.0 }, enrolledSubjects: [], isActive: false, enrollmentDetails: { schoolYear: '2020-2021', semester: 'Second Semester' }, sectionId: null },
  { id: 109, studentIdNo: '2021-00109', name: 'Jack Daniels', courseId: 'BSTM', yearLevel: 2, status: StudentStatus.NotEnrolled, grades: { 'CTHC1003': 2.25, 'CTHC1007': 3.0, 'TOUR1003': 1.75 }, enrolledSubjects: [], isActive: false, enrollmentDetails: { schoolYear: '2021-2022', semester: 'First Semester' }, sectionId: null },
  { id: 110, studentIdNo: '2018-00110', name: 'Karen White', courseId: 'BSIT', yearLevel: 3, status: StudentStatus.NotEnrolled, grades: { 'CITE1004': 1.0, 'CITE1003': 1.0, 'CITE1006': 1.5, 'COSC1003': 2.0, 'CITE1011': 2.5 }, enrolledSubjects: [], isActive: false, enrollmentDetails: { schoolYear: '2018-2019', semester: 'First Semester' }, sectionId: null },
  { id: 111, studentIdNo: '2022-00111', name: 'Leo King', courseId: 'ACT', yearLevel: 1, status: StudentStatus.NotEnrolled, grades: { 'CITE1004': 1.75, 'CITE1003': 2.0 }, enrolledSubjects: [], isActive: false, enrollmentDetails: { schoolYear: '2022-2023', semester: 'Second Semester' }, sectionId: null },
];

export const studentData = initialStudentData;